'use client';

import { useState } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { 
  MapPin, 
  Calendar, 
  ChevronLeft, 
  ChevronRight,
  Heart,
  Share2,
  Users,
  DollarSign,
  Clock,
  MessageSquare,
  CheckCircle
} from 'lucide-react';
import { getCrowdfundingById } from '@/lib/data';
import { formatCurrency, formatDate, getDaysLeft } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface CrowdfundingDetailPageProps {
  params: {
    id: string;
  };
}

export default function CrowdfundingDetailPage({ params }: CrowdfundingDetailPageProps) {
  const project = getCrowdfundingById(params.id);
  const [currentImage, setCurrentImage] = useState(0);
  const [donationAmount, setDonationAmount] = useState<number | ''>(50);
  const [customAmount, setCustomAmount] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);
  const [showDonationModal, setShowDonationModal] = useState(false);

  if (!project) {
    notFound();
  }

  const progress = Math.min((project.currentAmount / project.goalAmount) * 100, 100);
  const daysLeft = getDaysLeft(project.deadline);

  const quickAmounts = [50, 100, 200, 500, 1000];

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  const handleAmountSelect = (amount: number) => {
    setDonationAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmount = (value: string) => {
    const numValue = parseInt(value);
    if (value === '' || (!isNaN(numValue) && numValue >= 0)) {
      setCustomAmount(value);
      setDonationAmount(value === '' ? '' : numValue);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <a href="/" className="hover:text-primary-600">首页</a>
        <span>/</span>
        <a href="/crowdfunding" className="hover:text-primary-600">公益众筹</a>
        <span>/</span>
        <span className="text-gray-800">{project.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Image Gallery */}
          <div className="relative">
            <div className="relative aspect-[16/9] rounded-xl overflow-hidden">
              <Image
                src={project.images[currentImage]}
                alt={project.title}
                fill
                className="object-cover"
                priority
              />
              {project.images.length > 1 && (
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
                <span className="bg-secondary-500 text-white text-sm font-medium px-4 py-2 rounded-full">
                  {project.category}
                </span>
              </div>
            </div>
            {/* Thumbnails */}
            {project.images.length > 1 && (
              <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
                {project.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImage(index)}
                    className={`relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 ${
                      currentImage === index
                        ? 'ring-2 ring-secondary-500 ring-offset-2'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${project.title} ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Project Info */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                  {project.title}
                </h1>
                <div className="flex items-center gap-2 text-gray-500">
                  <span className="font-medium">{project.organizer}</span>
                  <span className="mx-2">·</span>
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(project.createdAt)} 发布</span>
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

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between items-end mb-2">
                <div>
                  <span className="text-2xl font-bold text-gray-800">
                    {formatCurrency(project.currentAmount)}
                  </span>
                  <span className="text-gray-500 ml-2">
                    目标 {formatCurrency(project.goalAmount)}
                  </span>
                </div>
                <span className="text-lg font-bold text-secondary-600">
                  {Math.round(progress)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-secondary-500 to-secondary-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between text-sm text-gray-500 mt-3">
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{project.backers} 人支持</span>
                </div>
                <div className={cn(
                  'flex items-center gap-1',
                  daysLeft < 7 ? 'text-red-500' : ''
                )}>
                  <Clock className="w-4 h-4" />
                  <span>{daysLeft > 0 ? `剩余 ${daysLeft} 天` : '已结束'}</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-800 mb-4">项目详情</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                {project.description}
              </p>
              <p className="text-gray-600 leading-relaxed">
                您的每一份捐款都将直接用于项目执行。我们承诺100%透明，定期发布项目进展报告，
                让您清楚了解每一分钱的去向。所有项目都经过严格审核，确保真实有效。
              </p>
            </div>

            {/* Updates */}
            {project.updates.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <MessageSquare className="w-6 h-6" />
                  项目动态 ({project.updates.length})
                </h2>
                <div className="space-y-6">
                  {project.updates.map((update, index) => (
                    <div key={update.id} className="border-l-4 border-secondary-500 pl-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDate(update.createdAt)}</span>
                        </div>
                        <span className="text-xs bg-secondary-100 text-secondary-700 px-2 py-0.5 rounded">
                          第 {index + 1} 次更新
                        </span>
                      </div>
                      <h3 className="font-semibold text-gray-800 mb-2">{update.title}</h3>
                      <p className="text-gray-600">{update.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Donation Card */}
          <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-secondary-500" />
              支持这个项目
            </h3>

            {/* Quick Amounts */}
            <div className="grid grid-cols-5 gap-2 mb-4">
              {quickAmounts.map((amount) => (
                <button
                  key={amount}
                  onClick={() => handleAmountSelect(amount)}
                  className={`py-3 rounded-lg text-sm font-medium transition-colors ${
                    donationAmount === amount && customAmount === ''
                      ? 'bg-secondary-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  ¥{amount}
                </button>
              ))}
            </div>

            {/* Custom Amount */}
            <div className="relative mb-4">
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">¥</span>
              <input
                type="text"
                placeholder="自定义金额"
                value={customAmount}
                onChange={(e) => handleCustomAmount(e.target.value)}
                className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent"
              />
            </div>

            {/* Donate Button */}
            <button
              onClick={() => setShowDonationModal(true)}
              disabled={!donationAmount || donationAmount <= 0}
              className="w-full bg-secondary-500 hover:bg-secondary-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-lg transition-colors text-lg flex items-center justify-center gap-2"
            >
              <Heart className="w-5 h-5" />
              立即捐赠 {donationAmount && donationAmount > 0 ? `¥${donationAmount}` : ''}
            </button>

            {/* Trust Badges */}
            <div className="mt-6 pt-6 border-t border-gray-100">
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>资金安全</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>项目真实</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>进度透明</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>随时退款</span>
                </div>
              </div>
            </div>
          </div>

          {/* Organizer Info */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">发起方</h3>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-secondary-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">{project.organizer}</p>
                <p className="text-sm text-green-600">已认证</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              专业的流浪动物救助机构，致力于为流浪动物提供医疗、寄养和领养服务。
            </p>
          </div>
        </div>
      </div>

      {/* Donation Modal */}
      {showDonationModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">确认捐赠</h3>
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">捐赠金额</span>
                <span className="text-2xl font-bold text-secondary-600">
                  {formatCurrency(donationAmount as number)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">项目</span>
                <span className="font-medium text-gray-800 text-right line-clamp-1">
                  {project.title}
                </span>
              </div>
            </div>
            
            <p className="text-sm text-gray-500 mb-6">
              请选择支付方式完成捐赠。您的捐赠将帮助更多流浪动物。
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowDonationModal(false)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-lg transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => {
                  alert(`感谢您的捐赠！金额：¥${donationAmount}`);
                  setShowDonationModal(false);
                }}
                className="flex-1 bg-secondary-500 hover:bg-secondary-600 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                确认支付
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
