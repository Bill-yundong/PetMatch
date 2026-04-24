'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Radar,
  MapPin,
  Search,
  RefreshCw,
  AlertCircle,
  X,
  Navigation,
  LocateFixed,
  Filter,
  Dog,
  Cat,
  ChevronRight
} from 'lucide-react';
import {
  Coordinates,
  NearbyPet,
  getCurrentPosition,
  formatDistance,
  getMockNearbyPets
} from '@/lib/services/geolocation';
import { cn } from '@/lib/utils';
import { getDefaultPetImageSrc } from '@/components/ui/DefaultPetImage';

const BEIJING_LOCATION: Coordinates = {
  latitude: 39.9042,
  longitude: 116.4074
};

export default function RadarPage() {
  const [userLocation, setUserLocation] = useState<Coordinates | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [nearbyPets, setNearbyPets] = useState<NearbyPet[]>([]);
  const [selectedRadius, setSelectedRadius] = useState<number>(10);
  const [selectedType, setSelectedType] = useState<'all' | 'dog' | 'cat'>('all');
  const [selectedPet, setSelectedPet] = useState<NearbyPet | null>(null);
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set());

  const handleImageError = (petId: string) => {
    setImageErrors((prev) => new Set(prev).add(petId));
  };

  const getImageSrc = (pet: NearbyPet): string => {
    if (imageErrors.has(pet.id) || !pet.image) {
      return getDefaultPetImageSrc(pet.type as 'dog' | 'cat');
    }
    return pet.image;
  };

  const loadNearbyPets = useCallback((location: Coordinates, radius: number) => {
    const pets = getMockNearbyPets(location, radius);
    setNearbyPets(pets);
  }, []);

  const handleGetLocation = async () => {
    setIsLocating(true);
    setLocationError(null);
    
    try {
      const result = await getCurrentPosition();
      
      if (result.success && result.coordinates) {
        setUserLocation(result.coordinates);
        loadNearbyPets(result.coordinates, selectedRadius);
      } else {
        setLocationError(result.error?.message || '无法获取位置信息');
        setUserLocation(BEIJING_LOCATION);
        loadNearbyPets(BEIJING_LOCATION, selectedRadius);
      }
    } catch (error) {
      setLocationError('获取位置时发生错误');
      setUserLocation(BEIJING_LOCATION);
      loadNearbyPets(BEIJING_LOCATION, selectedRadius);
    } finally {
      setIsLocating(false);
    }
  };

  const handleRadiusChange = (radius: number) => {
    setSelectedRadius(radius);
    if (userLocation) {
      loadNearbyPets(userLocation, radius);
    }
  };

  const filteredPets = selectedType === 'all' 
    ? nearbyPets 
    : nearbyPets.filter(pet => pet.type === selectedType);

  useEffect(() => {
    handleGetLocation();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-500 text-white">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Radar className="w-6 h-6" />
                <h1 className="text-2xl font-bold">寻宠雷达</h1>
              </div>
              <p className="text-white/80 text-sm">
                发现您周边 {selectedRadius}km 内的待领养毛孩子
              </p>
            </div>
            <button
              onClick={handleGetLocation}
              disabled={isLocating}
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 disabled:opacity-50 px-4 py-2 rounded-lg transition-colors"
            >
              <RefreshCw className={cn('w-4 h-4', isLocating && 'animate-spin')} />
              <span className="text-sm">刷新</span>
            </button>
          </div>
        </div>
      </div>

      {/* Location Error */}
      {locationError && (
        <div className="bg-yellow-50 border-b border-yellow-200">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-yellow-800">
                  {locationError}
                </p>
                <p className="text-xs text-yellow-600 mt-1">
                  当前使用默认位置（北京市中心）进行演示
                </p>
              </div>
              <button
                onClick={() => setLocationError(null)}
                className="text-yellow-600 hover:text-yellow-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-6">
        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            {/* Radius Selector */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                搜索半径
              </label>
              <div className="flex gap-2">
                {[5, 10, 20, 50].map((radius) => (
                  <button
                    key={radius}
                    onClick={() => handleRadiusChange(radius)}
                    className={cn(
                      'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                      selectedRadius === radius
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    )}
                  >
                    {radius}km
                  </button>
                ))}
              </div>
            </div>

            {/* Type Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                宠物类型
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedType('all')}
                  className={cn(
                    'flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                    selectedType === 'all'
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  )}
                >
                  <Filter className="w-4 h-4" />
                  全部
                </button>
                <button
                  onClick={() => setSelectedType('dog')}
                  className={cn(
                    'flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                    selectedType === 'dog'
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  )}
                >
                  <Dog className="w-4 h-4" />
                  狗狗
                </button>
                <button
                  onClick={() => setSelectedType('cat')}
                  className={cn(
                    'flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                    selectedType === 'cat'
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  )}
                >
                  <Cat className="w-4 h-4" />
                  猫咪
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Radar Visualization */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden sticky top-24">
              <div className="bg-gradient-to-br from-primary-50 to-primary-100 p-4 border-b">
                <h2 className="font-semibold text-gray-800 flex items-center gap-2">
                  <LocateFixed className="w-5 h-5 text-primary-600" />
                  雷达视图
                </h2>
              </div>
              
              <div className="p-4">
                <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-full overflow-hidden border-2 border-primary-200">
                  {/* Radar Circles */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-1/5 h-1/5 rounded-full border border-primary-200 border-dashed" />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-2/5 h-2/5 rounded-full border border-primary-200 border-dashed" />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-3/5 h-3/5 rounded-full border border-primary-200 border-dashed" />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-4/5 h-4/5 rounded-full border border-primary-200 border-dashed" />
                  </div>

                  {/* Cross lines */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="absolute w-full h-px bg-primary-200/50" />
                    <div className="absolute w-px h-full bg-primary-200/50" />
                  </div>

                  {/* Center Point (User) */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      <div className="w-4 h-4 bg-primary-500 rounded-full animate-pulse" />
                      <div className="absolute inset-0 w-4 h-4 bg-primary-500 rounded-full animate-ping" />
                    </div>
                  </div>

                  {/* Pet Markers */}
                  {filteredPets.map((pet, index) => {
                    const angle = (index / Math.max(filteredPets.length, 1)) * 2 * Math.PI;
                    const maxDistance = selectedRadius;
                    const distancePercent = Math.min(pet.distance / maxDistance, 0.9);
                    const radius = 40 * distancePercent;
                    const x = 50 + radius * Math.cos(angle);
                    const y = 50 + radius * Math.sin(angle);

                    return (
                      <button
                        key={pet.id}
                        onClick={() => setSelectedPet(pet)}
                        className={cn(
                          'absolute w-6 h-6 rounded-full border-2 border-white shadow-md transform -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-125',
                          pet.type === 'dog' ? 'bg-blue-500' : 'bg-pink-500',
                          selectedPet?.id === pet.id && 'ring-2 ring-yellow-400 scale-125'
                        )}
                        style={{
                          left: `${x}%`,
                          top: `${y}%`,
                        }}
                      >
                        {pet.type === 'dog' ? (
                          <Dog className="w-3 h-3 text-white mx-auto mt-1" />
                        ) : (
                          <Cat className="w-3 h-3 text-white mx-auto mt-1" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Legend */}
                <div className="mt-4 flex justify-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-primary-500" />
                    <span className="text-gray-600">我的位置</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500" />
                    <span className="text-gray-600">狗狗</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-pink-500" />
                    <span className="text-gray-600">猫咪</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pets List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="bg-gradient-to-br from-primary-50 to-primary-100 p-4 border-b">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-gray-800 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary-600" />
                    附近的毛孩子
                  </h2>
                  <span className="text-sm text-primary-600 font-medium">
                    共 {filteredPets.length} 只
                  </span>
                </div>
              </div>

              {isLocating ? (
                <div className="p-12 text-center">
                  <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-gray-600">正在搜索附近的毛孩子...</p>
                </div>
              ) : filteredPets.length === 0 ? (
                <div className="p-12 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    附近没有找到宠物
                  </h3>
                  <p className="text-gray-600">
                    尝试扩大搜索范围或更换宠物类型
                  </p>
                </div>
              ) : (
                <div className="divide-y">
                  {filteredPets.map((pet) => (
                    <div
                      key={pet.id}
                      className={cn(
                        'p-4 hover:bg-gray-50 transition-colors cursor-pointer',
                        selectedPet?.id === pet.id && 'bg-primary-50'
                      )}
                      onClick={() => setSelectedPet(pet)}
                    >
                      <div className="flex gap-4">
                        {/* Pet Image */}
                        <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                          <Image
                            src={getImageSrc(pet)}
                            alt={pet.name}
                            fill
                            className="object-cover"
                            sizes="80px"
                            onError={() => handleImageError(pet.id)}
                          />
                        </div>

                        {/* Pet Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                                {pet.name}
                                {pet.type === 'dog' ? (
                                  <Dog className="w-4 h-4 text-blue-500" />
                                ) : (
                                  <Cat className="w-4 h-4 text-pink-500" />
                                )}
                              </h3>
                              <p className="text-sm text-gray-500 mt-0.5">
                                {pet.breed} · {pet.gender === 'male' ? '公' : '母'} · {pet.age}
                              </p>
                            </div>
                            
                            {/* Distance Badge */}
                            <div className="flex items-center gap-1 bg-primary-50 text-primary-600 px-2.5 py-1 rounded-full">
                              <Navigation className="w-3.5 h-3.5" />
                              <span className="text-sm font-medium">
                                {formatDistance(pet.distance)}
                              </span>
                            </div>
                          </div>

                          <div className="mt-2 flex items-center gap-4">
                            <div className="flex items-center gap-1.5 text-sm text-gray-500">
                              <MapPin className="w-4 h-4" />
                              <span className="truncate">{pet.address}</span>
                            </div>
                            <div className="text-sm text-gray-500">
                              {pet.rescueStation}
                            </div>
                          </div>
                        </div>

                        {/* Arrow */}
                        <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0 mt-8" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Selected Pet Detail Modal */}
      {selectedPet && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full max-w-lg max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="relative">
              <div className="aspect-video relative">
                <Image
                  src={getImageSrc(selectedPet)}
                  alt={selectedPet.name}
                  fill
                  className="object-cover"
                  priority
                  onError={() => handleImageError(selectedPet.id)}
                />
                <button
                  onClick={() => setSelectedPet(null)}
                  className="absolute top-4 right-4 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[50vh]">
              {/* Title */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-xl font-bold text-gray-800">
                      {selectedPet.name}
                    </h2>
                    {selectedPet.type === 'dog' ? (
                      <Dog className="w-5 h-5 text-blue-500" />
                    ) : (
                      <Cat className="w-5 h-5 text-pink-500" />
                    )}
                  </div>
                  <p className="text-gray-500">
                    {selectedPet.breed} · {selectedPet.gender === 'male' ? '公' : '母'} · {selectedPet.age}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 bg-primary-50 text-primary-600 px-3 py-1.5 rounded-full">
                  <Navigation className="w-4 h-4" />
                  <span className="font-semibold">
                    {formatDistance(selectedPet.distance)}
                  </span>
                </div>
              </div>

              {/* Location Info */}
              <div className="bg-gray-50 rounded-xl p-4 mb-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-800 mb-0.5">
                      {selectedPet.rescueStation}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {selectedPet.address}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      坐标: {selectedPet.latitude.toFixed(4)}°N, {selectedPet.longitude.toFixed(4)}°E
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-blue-50 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-blue-600">
                    {selectedPet.distance}
                  </p>
                  <p className="text-xs text-blue-500">公里</p>
                </div>
                <div className="bg-green-50 rounded-lg p-3 text-center">
                  <p className="text-lg font-bold text-green-600">
                    {selectedPet.age}
                  </p>
                  <p className="text-xs text-green-500">年龄</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-3 text-center">
                  <p className="text-lg font-bold text-purple-600">
                    {selectedPet.gender === 'male' ? '公' : '母'}
                  </p>
                  <p className="text-xs text-purple-500">性别</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Link
                  href={`/adopt/${selectedPet.id}`}
                  className="flex-1 bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 rounded-xl transition-colors text-center"
                >
                  查看详情
                </Link>
                <button className="flex-1 bg-secondary-50 hover:bg-secondary-100 text-secondary-600 font-semibold py-3 rounded-xl transition-colors">
                  加入收藏
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
