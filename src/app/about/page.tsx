import { Heart, Users, Award, Shield } from 'lucide-react';
import { getRescueStations } from '@/lib/data';

export default function AboutPage() {
  const rescueStations = getRescueStations();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-6">
            关于 PetMatch
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
            让每一个生命都被温柔以待
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              我们的使命
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              PetMatch 致力于为流浪动物搭建一个连接爱心人士与救助机构的桥梁。我们相信，每一只流浪动物都有权利拥有一个温暖的家，每一个生命都值得被尊重和爱护。
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              通过我们的平台，您可以：
            </p>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-primary-500" />
                领养可爱的流浪动物，给它们一个家
              </li>
              <li className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-primary-500" />
                参与公益众筹，帮助更多需要救助的动物
              </li>
              <li className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-primary-500" />
                实时追踪申请进度，透明公开
              </li>
              <li className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-primary-500" />
                加入爱心社区，分享领养经验
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">500+</div>
              <div className="text-gray-700">成功领养</div>
            </div>
            <div className="bg-gradient-to-br from-secondary-100 to-secondary-200 rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold text-secondary-600 mb-2">200+</div>
              <div className="text-gray-700">众筹项目</div>
            </div>
            <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">50万+</div>
              <div className="text-gray-700">筹集资金</div>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">1000+</div>
              <div className="text-gray-700">爱心人士</div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
          我们的核心价值观
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              关爱生命
            </h3>
            <p className="text-gray-600">
              尊重每一个生命，用爱心和耐心对待每一只动物
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-secondary-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              社区共建
            </h3>
            <p className="text-gray-600">
              携手爱心人士和救助机构，共同构建和谐社区
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              透明公开
            </h3>
            <p className="text-gray-600">
              所有流程公开透明，让每一份爱心都有迹可循
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              专业可靠
            </h3>
            <p className="text-gray-600">
              与专业救助机构合作，提供专业的领养服务
            </p>
          </div>
        </div>
        </div>
      </div>

      {/* Partner Rescue Stations */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-4">
          合作救助机构
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
          我们与全国多家专业救助机构合作，为您提供最可靠的领养服务
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {rescueStations.map((station) => (
            <div key={station.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="aspect-video relative">
                <img
                  src={station.image}
                  alt={station.name}
                  className="w-full h-full object-cover"
                />
                {station.verified && (
                  <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    已认证
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2">{station.name}</h3>
                <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                  {station.description}
                </p>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">
                    {station.petCount} 只待领养
                  </span>
                  <div className="flex items-center gap-1 text-yellow-600">
                    <span className="font-medium">{station.rating}</span>
                    <span>★</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-gradient-to-r from-primary-50 to-secondary-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
            如何开始
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-20 h-20 bg-white rounded-full shadow-md flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-primary-600">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                浏览选择
              </h3>
              <p className="text-gray-600">
                在领养中心浏览可爱的毛孩子们，找到与您有缘的那一个
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-white rounded-full shadow-md flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-primary-600">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                提交申请
              </h3>
              <p className="text-gray-600">
                填写领养申请表，我们会在3-5个工作日内与您联系
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-white rounded-full shadow-md flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-primary-600">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                带回家
              </h3>
              <p className="text-gray-600">
                审核通过后，签订领养协议，将可爱的毛孩子带回家
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
