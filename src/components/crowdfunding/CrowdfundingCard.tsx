'use client';

import Image from 'next/image';
import Link from 'next/link';
import { CrowdfundingProject } from '@/lib/types';
import { Users, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CrowdfundingCardProps {
  project: CrowdfundingProject;
}

export default function CrowdfundingCard({ project }: CrowdfundingCardProps) {
  const progress = Math.min((project.currentAmount / project.goalAmount) * 100, 100);
  const daysLeft = Math.ceil(
    (new Date(project.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <Link href={`/crowdfunding/${project.id}`} className="card group">
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={project.images[0]}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-secondary-500 text-white text-xs font-medium px-3 py-1 rounded-full">
            {project.category}
          </span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
          <div className="flex justify-between text-white text-sm mb-2">
            <span className="font-bold text-lg">¥{project.currentAmount.toLocaleString()}</span>
            <span className="text-white/80">目标 ¥{project.goalAmount.toLocaleString()}</span>
          </div>
          <div className="w-full bg-white/30 rounded-full h-2">
            <div
              className="bg-secondary-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
          {project.title}
        </h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {project.description}
        </p>
        <div className="flex justify-between items-center text-sm text-gray-500">
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-1" />
            <span>{project.backers} 人支持</span>
          </div>
          <div className={cn(
            'flex items-center',
            daysLeft < 7 ? 'text-red-500' : ''
          )}>
            <Calendar className="w-4 h-4 mr-1" />
            <span>{daysLeft > 0 ? `剩余 ${daysLeft} 天` : '已结束'}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
