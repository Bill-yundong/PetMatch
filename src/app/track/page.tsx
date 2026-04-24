'use client';

import { Search, CheckCircle, Clock, ChevronRight, Search as SearchIcon } from 'lucide-react';
import { getTrackingItems } from '@/lib/data';
import { TrackingItem, TrackingStep } from '@/lib/types';
import { formatDate } from '@/lib/utils';
import { useState } from 'react';

export default function TrackPage() {
  const trackingItems = getTrackingItems();
  const [searchId, setSearchId] = useState('');
  const [foundItem, setFoundItem] = useState<TrackingItem | null>(null);
  const [searchAttempted, setSearchAttempted] = useState(false);

  const handleSearch = () => {
    setSearchAttempted(true);
    const item = trackingItems.find(
      t => t.id === searchId || t.relatedId === searchId
    );
    setFoundItem(item || null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            状态追踪
          </h1>
          <p className="text-lg opacity-90 max-w-2xl mx-auto mb-8">
            实时追踪您的领养申请或众筹项目进度，了解每一个环节的最新动态
          </p>
          
          {/* Search Box */}
          <div className="max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="输入追踪编号（如：track-001 或 pet-001）"
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  className="w-full pl-12 pr-4 py-4 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-secondary-500"
                />
              </div>
              <button
                onClick={handleSearch}
                className="bg-secondary-500 hover:bg-secondary-600 text-white font-semibold px-8 py-4 rounded-lg transition-colors"
              >
                查询
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Search Results */}
      {searchAttempted && (
        <div className="container mx-auto px-4 py-8">
          {foundItem ? (
            <div className="bg-white rounded-xl shadow-sm p-6 md:p-8">
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-8 border-b border-gray-100">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                  <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                    foundItem.type === 'adoption' 
                      ? 'bg-primary-100 text-primary-700'
                      : 'bg-secondary-100 text-secondary-700'
                  }`}>
                    {foundItem.type === 'adoption' ? '领养申请' : '众筹项目'}
                  </span>
                  <span className="text-sm text-gray-500">
                    编号：{foundItem.id}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {foundItem.title}
                </h2>
                <p className="text-gray-500 mt-1">
                  创建时间：{formatDate(foundItem.createdAt)}
                </p>
              </div>
              
              {/* Status Badge */}
              <div className="flex items-center gap-4 mb-8">
                <span className="text-gray-600">当前状态：</span>
                <span className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full font-medium">
                  <Clock className="w-4 h-4" />
                  进行中
                </span>
              </div>

              {/* Progress Steps */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-6">进度明细</h3>
                <div className="relative">
                  {/* Timeline Line */}
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200" />
                  
                  {/* Steps */}
                  <div className="space-y-8">
                    {foundItem.steps.map((step, index) => (
                      <TimelineStep 
                        key={step.id} 
                        step={step} 
                        index={index} 
                        isLast={index === foundItem.steps.length - 1}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-xl shadow-sm">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <SearchIcon className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                未找到相关记录
              </h3>
              <p className="text-gray-600 max-w-md mx-auto">
                请检查您输入的追踪编号是否正确，或联系客服获取帮助。
              </p>
            </div>
          )}
        </div>
      )}

      {/* Recent Trackings */}
      {!searchAttempted && (
        <div className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">最近追踪示例</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {trackingItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => {
                setSearchId(item.id);
                setSearchAttempted(true);
                setFoundItem(item);
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                    item.type === 'adoption' 
                      ? 'bg-primary-100 text-primary-700'
                      : 'bg-secondary-100 text-secondary-700'
                  }`}>
                    {item.type === 'adoption' ? '领养申请' : '众筹项目'}
                  </span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500 mb-4">
                编号：{item.id} · 创建时间：{formatDate(item.createdAt)}
              </p>
              
              {/* Progress Bar */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">
                    进度：第 {item.currentStep} / {item.totalSteps} 步
                  </span>
                  <span className="text-primary-600 font-medium">
                    {Math.round((item.currentStep / item.totalSteps) * 100)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(item.currentStep / item.totalSteps) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
          </div>
        </div>
      )}

      {/* Help Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">如何追踪我的申请？</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">1</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">获取追踪编号</h3>
              <p className="text-gray-600 text-sm">
                提交领养申请或参与众筹后，您将收到包含追踪编号的确认邮件
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">2</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">输入编号查询</h3>
              <p className="text-gray-600 text-sm">
                在上方搜索框中输入追踪编号，点击查询按钮查看实时进度
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">3</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">查看详细进度</h3>
              <p className="text-gray-600 text-sm">
                通过时间线查看每个步骤的详细信息，了解当前状态和预计完成时间
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TimelineStep({ step, index, isLast }: { step: TrackingStep; index: number; isLast: boolean }) {
  const statusColors = {
    completed: 'bg-green-500',
    active: 'bg-blue-500 animate-pulse',
    pending: 'bg-gray-300',
  };

  const textColors = {
    completed: 'text-green-600',
    active: 'text-blue-600',
    pending: 'text-gray-500',
  };

  return (
    <div className="relative pl-12">
      {/* Circle */}
      <div className={`absolute left-2 w-5 h-5 rounded-full ${statusColors[step.status]} ring-4 ring-white`}>
        {step.status === 'completed' && (
          <CheckCircle className="w-3 h-3 text-white mx-auto mt-1" />
        )}
      </div>
      
      {/* Content */}
      <div className={`${step.status === 'active' ? 'bg-blue-50 rounded-lg p-4 -ml-4' : ''}`}>
        <div className="flex items-center gap-3 mb-1">
          <span className={`font-semibold ${textColors[step.status]}`}>
            {step.title}
          </span>
          {step.date && (
            <span className="text-sm text-gray-500">
              · {step.date}
            </span>
          )}
        </div>
        <p className="text-sm text-gray-600">
          {step.description}
        </p>
      </div>
    </div>
  );
}
