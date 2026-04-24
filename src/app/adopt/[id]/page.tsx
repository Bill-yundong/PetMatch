'use client';

import { useState } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { 
  MapPin, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  ChevronLeft, 
  ChevronRight,
  Heart,
  Share2,
  Phone,
  Mail,
  Clock
} from 'lucide-react';
import { getPetById } from '@/lib/data';
import { formatDate } from '@/lib/utils';
import { getDefaultPetImageSrc } from '@/components/ui/DefaultPetImage';

interface PetDetailPageProps {
  params: {
    id: string;
  };
}

export default function PetDetailPage({ params }: PetDetailPageProps) {
  const pet = getPetById(params.id);
  const [currentImage, setCurrentImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());

  if (!pet) {
    notFound();
  }

  const statusColors = {
    available: 'bg-green-500',
    pending: 'bg-yellow-500',
    adopted: 'bg-gray-500',
  };

  const statusLabels = {
    available: '可领养',
    pending: '审核中',
    adopted: '已领养',
  };

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % pet.images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + pet.images.length) % pet.images.length);
  };

  const handleImageError = (index: number) => {
    setImageErrors((prev) => new Set(prev).add(index));
  };

  const getImageSrc = (index: number): string => {
    if (imageErrors.has(index) || !pet.images[index]) {
      return getDefaultPetImageSrc(pet.type as 'dog' | 'cat');
    }
    return pet.images[index];
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <a href="/" className="hover:text-primary-600">首页</a>
        <span>/</span>
        <a href="/adopt" className="hover:text-primary-600">领养中心</a>
        <span>/</span>
        <span className="text-gray-800">{pet.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Image Gallery */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
              <Image
                src={getImageSrc(currentImage)}
                alt={pet.name}
                fill
                className="object-cover"
                priority
                onError={() => handleImageError(currentImage)}
              />
              {pet.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6 text-gray-800" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full transition-colors"
                  >
                    <ChevronRight className="w-6 h-6 text-gray-800" />
                  </button>
                </>
              )}
              <div className="absolute top-4 left-4">
                <span className={`${statusColors[pet.status]} text-white text-sm font-medium px-4 py-2 rounded-full`}>
                  {statusLabels[pet.status]}
                </span>
              </div>
            </div>
            {/* Thumbnails */}
            {pet.images.length > 1 && (
              <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
                {pet.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImage(index)}
                    className={`relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 ${
                      currentImage === index
                        ? 'ring-2 ring-primary-500 ring-offset-2'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={getImageSrc(index)}
                      alt={`${pet.name} ${index + 1}`}
                      fill
                      className="object-cover"
                      onError={() => handleImageError(index)}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Pet Info */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                  {pet.name}
                </h1>
                <div className="flex items-center gap-2 text-gray-500">
                  <MapPin className="w-4 h-4" />
                  <span>{pet.location}</span>
                  <span className="mx-2">·</span>
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(pet.createdAt)} 发布</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`p-3 rounded-full border transition-colors ${
                    isFavorite
                      ? 'border-secondary-500 bg-secondary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Heart
                    className={`w-5 h-5 ${
                      isFavorite ? 'text-secondary-500 fill-secondary-500' : 'text-gray-600'
                    }`}
                  />
                </button>
                <button className="p-3 rounded-full border border-gray-200 hover:border-gray-300 transition-colors">
                  <Share2 className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Basic Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <p className="text-sm text-gray-500 mb-1">品种</p>
                <p className="font-semibold text-gray-800">{pet.breed}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <p className="text-sm text-gray-500 mb-1">年龄</p>
                <p className="font-semibold text-gray-800">{pet.age}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <p className="text-sm text-gray-500 mb-1">性别</p>
                <p className="font-semibold text-gray-800">{pet.gender === 'male' ? '公' : '母'}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <p className="text-sm text-gray-500 mb-1">类型</p>
                <p className="font-semibold text-gray-800">
                  {pet.type === 'dog' ? '狗狗' : pet.type === 'cat' ? '猫咪' : '其他'}
                </p>
              </div>
            </div>

            {/* Health Status */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-800 mb-4">健康状态</h2>
              <div className="flex flex-wrap gap-3">
                <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
                  pet.vaccinated ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'
                }`}>
                  {pet.vaccinated ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  <span>已接种疫苗</span>
                </div>
                <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
                  pet.sterilized ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'
                }`}>
                  {pet.sterilized ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  <span>已绝育</span>
                </div>
                <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
                  pet.dewormed ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'
                }`}>
                  {pet.dewormed ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  <span>已驱虫</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">关于 {pet.name}</h2>
              <p className="text-gray-600 leading-relaxed">
                {pet.description}
              </p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Adoption Card */}
          <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">{pet.rescueStation}</p>
                <p className="text-sm text-gray-500">救助站已认证</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 text-gray-600">
                <Clock className="w-5 h-5 text-gray-400" />
                <span>申请处理时间：3-5个工作日</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Phone className="w-5 h-5 text-gray-400" />
                <span>联系电话：400-888-8888</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Mail className="w-5 h-5 text-gray-400" />
                <span>邮箱：contact@petmatch.com</span>
              </div>
            </div>

            {pet.status === 'available' && (
              <button className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-4 rounded-lg transition-colors text-lg">
                申请领养
              </button>
            )}

            {pet.status === 'pending' && (
              <div className="w-full bg-yellow-100 text-yellow-800 font-semibold py-4 rounded-lg text-center text-lg">
                审核中...
              </div>
            )}

            {pet.status === 'adopted' && (
              <div className="w-full bg-gray-100 text-gray-500 font-semibold py-4 rounded-lg text-center text-lg">
                已被领养
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
