'use client';

import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import PetCard from '@/components/pets/PetCard';
import { getAllPets } from '@/lib/data';
import { Pet, PetType, AdoptionStatus, Gender } from '@/lib/types';

export default function AdoptPage() {
  const pets = getAllPets();
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<PetType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<AdoptionStatus | 'all'>('all');
  const [genderFilter, setGenderFilter] = useState<Gender | 'all'>('all');
  const [showFilters, setShowFilters] = useState(false);

  const filteredPets = pets.filter((pet) => {
    const matchesSearch = 
      pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pet.breed.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pet.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || pet.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || pet.status === statusFilter;
    const matchesGender = genderFilter === 'all' || pet.gender === genderFilter;
    return matchesSearch && matchesType && matchesStatus && matchesGender;
  });

  const typeOptions: { value: PetType | 'all'; label: string }[] = [
    { value: 'all', label: '全部' },
    { value: 'dog', label: '狗狗' },
    { value: 'cat', label: '猫咪' },
    { value: 'other', label: '其他' },
  ];

  const statusOptions: { value: AdoptionStatus | 'all'; label: string }[] = [
    { value: 'all', label: '全部状态' },
    { value: 'available', label: '可领养' },
    { value: 'pending', label: '审核中' },
    { value: 'adopted', label: '已领养' },
  ];

  const genderOptions: { value: Gender | 'all'; label: string }[] = [
    { value: 'all', label: '全部性别' },
    { value: 'male', label: '公' },
    { value: 'female', label: '母' },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          领养中心
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          给它们一个温暖的家，每一个生命都值得被爱。浏览我们的毛孩子，找到你的命中注定。
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search Input */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="搜索宠物名称、品种或地区..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <Filter className="w-5 h-5" />
            <span>筛选</span>
          </button>
        </div>

        {/* Filter Options */}
        {showFilters && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-100">
            {/* Type Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                宠物类型
              </label>
              <div className="flex flex-wrap gap-2">
                {typeOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setTypeFilter(option.value)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      typeFilter === option.value
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                领养状态
              </label>
              <div className="flex flex-wrap gap-2">
                {statusOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setStatusFilter(option.value)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      statusFilter === option.value
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Gender Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                性别
              </label>
              <div className="flex flex-wrap gap-2">
                {genderOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setGenderFilter(option.value)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      genderFilter === option.value
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results Info */}
      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-600">
          共找到 <span className="font-bold text-primary-600">{filteredPets.length}</span> 只毛孩子
        </p>
      </div>

      {/* Pets Grid */}
      {filteredPets.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPets.map((pet) => (
            <PetCard key={pet.id} pet={pet} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">
            没有找到匹配的宠物
          </h3>
          <p className="text-gray-600">
            试试调整搜索条件或筛选器
          </p>
        </div>
      )}
    </div>
  );
}
