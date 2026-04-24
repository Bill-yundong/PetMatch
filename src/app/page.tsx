import Link from "next/link";
import { Heart, DollarSign, Users, Radar } from "lucide-react";
import PetCard from "@/components/pets/PetCard";
import CrowdfundingCard from "@/components/crowdfunding/CrowdfundingCard";
import { getFeaturedPets, getActiveCrowdfundings } from "@/lib/data";

export default function Home() {
  const featuredPets = getFeaturedPets();
  const activeCrowdfundings = getActiveCrowdfundings();

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-600 to-secondary-500 text-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              给它们一个温暖的家
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              通过领养代替购买，每一个生命都值得被爱。支持公益众筹，帮助更多流浪动物。
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/adopt"
                className="bg-white text-primary-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-full transition-colors duration-200"
              >
                立即领养
              </Link>
              <Link
                href="/radar"
                className="bg-secondary-500 hover:bg-secondary-600 text-white font-bold py-3 px-8 rounded-full transition-colors duration-200 flex items-center gap-2"
              >
                <Radar className="w-5 h-5" />
                寻宠雷达
              </Link>
              <Link
                href="/crowdfunding"
                className="bg-transparent border-2 border-white hover:bg-white hover:text-primary-600 font-bold py-3 px-8 rounded-full transition-colors duration-200"
              >
                参与众筹
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Link href="/adopt" className="text-center p-6 group">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Heart className="w-8 h-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              流浪动物领养
            </h3>
            <p className="text-gray-600">
              为流浪动物寻找温暖的家，通过领养代替购买，让每一个生命都被爱。
            </p>
          </Link>
          <Link href="/radar" className="text-center p-6 group">
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Radar className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              寻宠雷达
            </h3>
            <p className="text-gray-600">
              基于地理位置的智能推荐，自动发现您周边 5-10 公里内的待领养毛孩子。
            </p>
          </Link>
          <Link href="/crowdfunding" className="text-center p-6 group">
            <div className="bg-secondary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <DollarSign className="w-8 h-8 text-secondary-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              公益众筹
            </h3>
            <p className="text-gray-600">
              为流浪动物救助项目提供资金支持，透明公开，每一分钱都用于救助。
            </p>
          </Link>
          <Link href="/about" className="text-center p-6 group">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Users className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              爱心社区
            </h3>
            <p className="text-gray-600">
              加入我们的爱心社区，分享领养经验，交流救助心得，共同守护这些小生命。
            </p>
          </Link>
        </div>
      </section>

      {/* Featured Pets Section */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="section-title mb-0">待领养的毛孩子</h2>
          <Link
            href="/adopt"
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            查看全部 →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredPets.map((pet) => (
            <PetCard key={pet.id} pet={pet} />
          ))}
        </div>
      </section>

      {/* Active Crowdfunding Section */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="section-title mb-0">正在进行的众筹</h2>
            <Link
              href="/crowdfunding"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              查看全部 →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeCrowdfundings.map((project) => (
              <CrowdfundingCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-primary-500 to-secondary-400 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">
                500+
              </div>
              <div className="opacity-90">成功领养</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">
                200+
              </div>
              <div className="opacity-90">众筹项目</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">
                50万+
              </div>
              <div className="opacity-90">筹集资金</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">
                1000+
              </div>
              <div className="opacity-90">爱心人士</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
