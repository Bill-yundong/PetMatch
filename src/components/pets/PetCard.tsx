'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Pet } from '@/lib/types';
import { Heart, MapPin, CheckCircle } from 'lucide-react';
import { getDefaultPetImageSrc } from '@/components/ui/DefaultPetImage';

interface PetCardProps {
  pet: Pet;
}

export default function PetCard({ pet }: PetCardProps) {
  const [imgError, setImgError] = useState(false);
  const [imgSrc, setImgSrc] = useState<string>(pet.images[0] || '');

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

  const handleImageError = () => {
    if (!imgError) {
      setImgError(true);
      setImgSrc(getDefaultPetImageSrc(pet.type as 'dog' | 'cat'));
    }
  };

  const displaySrc = imgError ? getDefaultPetImageSrc(pet.type as 'dog' | 'cat') : (pet.images[0] || '');

  return (
    <Link href={`/adopt/${pet.id}`} className="card group">
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={displaySrc}
          alt={pet.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          onError={handleImageError}
        />
        <div className="absolute top-3 left-3">
          <span className={`${statusColors[pet.status]} text-white text-xs font-medium px-3 py-1 rounded-full`}>
            {statusLabels[pet.status]}
          </span>
        </div>
        <button className="absolute top-3 right-3 bg-white/80 hover:bg-white p-2 rounded-full transition-colors">
          <Heart className="w-5 h-5 text-gray-600 hover:text-secondary-500" />
        </button>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-800">{pet.name}</h3>
          <div className="flex items-center text-sm text-gray-500">
            <MapPin className="w-4 h-4 mr-1" />
            <span>{pet.location}</span>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
          <span>{pet.breed}</span>
          <span>·</span>
          <span>{pet.gender === 'male' ? '公' : '母'}</span>
          <span>·</span>
          <span>{pet.age}</span>
        </div>
        <div className="flex gap-2">
          {pet.vaccinated && (
            <span className="flex items-center text-xs text-green-600 bg-green-50 px-2 py-1 rounded">
              <CheckCircle className="w-3 h-3 mr-1" />
              已接种
            </span>
          )}
          {pet.sterilized && (
            <span className="flex items-center text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">
              <CheckCircle className="w-3 h-3 mr-1" />
              已绝育
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
