export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface LocationWithAddress extends Coordinates {
  address?: string;
  city?: string;
  district?: string;
}

export interface GeoFencingConfig {
  center: Coordinates;
  radius: number;
  unit: 'km' | 'm';
}

export interface NearbyPet extends Coordinates {
  id: string;
  name: string;
  breed: string;
  type: 'dog' | 'cat' | 'other';
  gender: 'male' | 'female';
  age: string;
  image: string;
  distance: number;
  address: string;
  rescueStation: string;
}

export type GeolocationErrorType = 
  | 'PERMISSION_DENIED'
  | 'POSITION_UNAVAILABLE'
  | 'TIMEOUT'
  | 'NOT_SUPPORTED'
  | 'UNKNOWN';

export interface GeolocationResult {
  success: boolean;
  coordinates?: Coordinates;
  error?: {
    type: GeolocationErrorType;
    message: string;
  };
}

const EARTH_RADIUS_KM = 6371;
const EARTH_RADIUS_M = 6371000;

function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

function toDegrees(radians: number): number {
  return radians * (180 / Math.PI);
}

export function calculateDistance(
  coords1: Coordinates,
  coords2: Coordinates,
  unit: 'km' | 'm' = 'km'
): number {
  const R = unit === 'km' ? EARTH_RADIUS_KM : EARTH_RADIUS_M;
  
  const dLat = toRadians(coords2.latitude - coords1.latitude);
  const dLon = toRadians(coords2.longitude - coords1.longitude);
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(coords1.latitude)) * 
    Math.cos(toRadians(coords2.latitude)) * 
    Math.sin(dLon / 2) * 
    Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  
  const distance = R * c;
  
  return Math.round(distance * 100) / 100;
}

export function isWithinGeoFence(
  point: Coordinates,
  fence: GeoFencingConfig
): boolean {
  const distance = calculateDistance(fence.center, point, fence.unit);
  return distance <= fence.radius;
}

export function filterPetsWithinRadius(
  pets: NearbyPet[],
  center: Coordinates,
  radius: number,
  unit: 'km' | 'm' = 'km'
): NearbyPet[] {
  return pets
    .map(pet => ({
      ...pet,
      distance: calculateDistance(center, pet, unit)
    }))
    .filter(pet => pet.distance <= radius)
    .sort((a, b) => a.distance - b.distance);
}

export async function getCurrentPosition(): Promise<GeolocationResult> {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve({
        success: false,
        error: {
          type: 'NOT_SUPPORTED',
          message: '您的浏览器不支持地理位置服务'
        }
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          success: true,
          coordinates: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          }
        });
      },
      (error) => {
        let errorType: GeolocationErrorType = 'UNKNOWN';
        let message = '获取位置信息失败';

        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorType = 'PERMISSION_DENIED';
            message = '您拒绝了位置访问权限';
            break;
          case error.POSITION_UNAVAILABLE:
            errorType = 'POSITION_UNAVAILABLE';
            message = '位置信息不可用';
            break;
          case error.TIMEOUT:
            errorType = 'TIMEOUT';
            message = '获取位置超时';
            break;
        }

        resolve({
          success: false,
          error: {
            type: errorType,
            message
          }
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  });
}

export function formatDistance(distance: number, unit: 'km' | 'm' = 'km'): string {
  if (unit === 'km' && distance < 1) {
    return `${Math.round(distance * 1000)}m`;
  }
  return `${distance}${unit === 'km' ? 'km' : 'm'}`;
}

export function getBoundsForRadius(
  center: Coordinates,
  radius: number,
  unit: 'km' | 'm' = 'km'
): {
  northEast: Coordinates;
  southWest: Coordinates;
} {
  const R = unit === 'km' ? EARTH_RADIUS_KM : EARTH_RADIUS_M;
  
  const latRadians = toRadians(center.latitude);
  const lonRadians = toRadians(center.longitude);
  
  const angularDistance = radius / R;
  
  const minLat = latRadians - angularDistance;
  const maxLat = latRadians + angularDistance;
  
  const deltaLon = Math.asin(Math.sin(angularDistance) / Math.cos(latRadians));
  const minLon = lonRadians - deltaLon;
  const maxLon = lonRadians + deltaLon;
  
  return {
    northEast: {
      latitude: toDegrees(maxLat),
      longitude: toDegrees(maxLon)
    },
    southWest: {
      latitude: toDegrees(minLat),
      longitude: toDegrees(minLon)
    }
  };
}

const defaultLocations: Record<string, LocationWithAddress> = {
  beijing: {
    latitude: 39.9042,
    longitude: 116.4074,
    address: '北京市朝阳区建国路88号',
    city: '北京市',
    district: '朝阳区'
  },
  shanghai: {
    latitude: 31.2304,
    longitude: 121.4737,
    address: '上海市浦东新区张江路100号',
    city: '上海市',
    district: '浦东新区'
  },
  guangzhou: {
    latitude: 23.1291,
    longitude: 113.2644,
    address: '广州市天河区体育西路200号',
    city: '广州市',
    district: '天河区'
  },
  shenzhen: {
    latitude: 22.5431,
    longitude: 114.0579,
    address: '深圳市南山区科技园路66号',
    city: '深圳市',
    district: '南山区'
  },
  chengdu: {
    latitude: 30.5728,
    longitude: 104.0668,
    address: '成都市武侯区人民南路四段',
    city: '成都市',
    district: '武侯区'
  },
  hangzhou: {
    latitude: 30.2741,
    longitude: 120.1551,
    address: '杭州市西湖区文三路',
    city: '杭州市',
    district: '西湖区'
  },
  nanjing: {
    latitude: 32.0603,
    longitude: 118.7969,
    address: '南京市鼓楼区中山路',
    city: '南京市',
    district: '鼓楼区'
  }
};

export function getRandomLocation(city?: string): LocationWithAddress {
  const cities = Object.keys(defaultLocations);
  const targetCity = city || cities[Math.floor(Math.random() * cities.length)];
  const baseLocation = defaultLocations[targetCity];
  
  const latOffset = (Math.random() - 0.5) * 0.1;
  const lonOffset = (Math.random() - 0.5) * 0.1;
  
  return {
    ...baseLocation,
    latitude: baseLocation.latitude + latOffset,
    longitude: baseLocation.longitude + lonOffset
  };
}

export function getMockNearbyPets(userLocation: Coordinates, radius: number = 10): NearbyPet[] {
  const petNames = ['小黄', '小白', '小黑', '小灰', '小花', '小橘', '小棕', '小斑'];
  const breeds = [
    { name: '金毛寻回犬', type: 'dog' as const },
    { name: '拉布拉多', type: 'dog' as const },
    { name: '橘猫', type: 'cat' as const },
    { name: '英短蓝猫', type: 'cat' as const },
    { name: '波斯猫', type: 'cat' as const },
    { name: '柴犬', type: 'dog' as const },
    { name: '布偶猫', type: 'cat' as const },
    { name: '德国牧羊犬', type: 'dog' as const }
  ];
  const stations = [
    '北京阳光救助站',
    '上海咪咪之家',
    '深圳爱心救助中心',
    '广州汪汪救助站',
    '成都宠物救助中心'
  ];
  const addresses = [
    '北京市朝阳区建国路88号',
    '北京市海淀区中关村大街',
    '北京市西城区西单北大街',
    '北京市东城区王府井大街',
    '北京市丰台区卢沟桥路'
  ];

  const mockPets: NearbyPet[] = [];
  
  for (let i = 0; i < 8; i++) {
    const angle = Math.random() * 2 * Math.PI;
    const distance = Math.random() * radius;
    
    const latOffset = (distance / EARTH_RADIUS_KM) * Math.sin(angle);
    const lonOffset = (distance / (EARTH_RADIUS_KM * Math.cos(toRadians(userLocation.latitude)))) * Math.cos(angle);
    
    const breed = breeds[i % breeds.length];
    
    mockPets.push({
      id: `nearby-pet-${String(i + 1).padStart(3, '0')}`,
      name: petNames[i],
      breed: breed.name,
      type: breed.type,
      gender: i % 2 === 0 ? 'male' : 'female',
      age: `${Math.floor(Math.random() * 5) + 1}岁`,
      image: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20${breed.type === 'dog' ? 'dog' : 'cat'}%20portrait%20professional%20photo&image_size=square_hd`,
      latitude: userLocation.latitude + toDegrees(latOffset),
      longitude: userLocation.longitude + toDegrees(lonOffset),
      distance: Math.round(distance * 10) / 10,
      address: addresses[i % addresses.length],
      rescueStation: stations[i % stations.length]
    });
  }
  
  return mockPets.sort((a, b) => a.distance - b.distance);
}

export const geolocationService = {
  calculateDistance,
  isWithinGeoFence,
  filterPetsWithinRadius,
  getCurrentPosition,
  formatDistance,
  getBoundsForRadius,
  getRandomLocation,
  getMockNearbyPets
};

export default geolocationService;
