import { 
  Pet, 
  CrowdfundingProject, 
  TrackingItem, 
  RescueStation,
  AdoptionApplication,
  Donation
} from './types';

const petImages = [
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20golden%20retriever%20dog%20portrait%20professional%20photo&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=adorable%20tabby%20cat%20looking%20at%20camera%20professional%20photo&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20labrador%20puppy%20sitting%20professional%20photo&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20persian%20cat%20fluffy%20white%20professional%20photo&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=happy%20shiba%20inu%20dog%20smiling%20professional%20photo&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=playful%20british%20shorthair%20cat%20professional%20photo&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=german%20shepherd%20puppy%20cute%20professional%20photo&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ragdoll%20cat%20beautiful%20blue%20eyes%20professional%20photo&image_size=square_hd',
];

const crowdfundingImages = [
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=animal%20rescue%20shelter%20with%20dogs%20and%20cats%20warm%20atmosphere&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=veterinarian%20treating%20injured%20dog%20compassionate%20professional&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=group%20of%20happy%20rescued%20animals%20playing%20together&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=building%20new%20animal%20shelter%20construction%20site&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=medical%20supplies%20for%20animal%20rescue%20organization&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=volunteers%20feeding%20stray%20animals%20compassionate%20scene&image_size=square_hd',
];

export const mockPets: Pet[] = [
  {
    id: 'pet-001',
    name: '大黄',
    type: 'dog',
    breed: '金毛寻回犬',
    gender: 'male',
    age: '2岁',
    description: '大黄是一只非常温顺的金毛，喜欢和人亲近。他之前因为家庭原因被送到救助站，但依然保持着对人类的信任和喜爱。他已经完成了所有疫苗接种和绝育手术，非常适合有孩子的家庭领养。',
    images: [petImages[0], petImages[2]],
    status: 'available',
    featured: true,
    rescueStation: '北京阳光救助站',
    createdAt: '2024-03-15',
    location: '北京市朝阳区',
    vaccinated: true,
    sterilized: true,
    dewormed: true,
  },
  {
    id: 'pet-002',
    name: '小橘',
    type: 'cat',
    breed: '橘猫',
    gender: 'female',
    age: '1岁',
    description: '小橘是一只可爱的橘猫，性格有些慢热，但一旦熟悉了就会非常粘人。她喜欢在阳光下睡觉，也喜欢玩逗猫棒。小橘已经完成了所有体检，非常健康。',
    images: [petImages[1], petImages[5]],
    status: 'available',
    featured: true,
    rescueStation: '上海咪咪之家',
    createdAt: '2024-03-20',
    location: '上海市浦东新区',
    vaccinated: true,
    sterilized: true,
    dewormed: true,
  },
  {
    id: 'pet-003',
    name: '豆豆',
    type: 'dog',
    breed: '拉布拉多',
    gender: 'male',
    age: '1.5岁',
    description: '豆豆是一只活泼的拉布拉多，精力充沛，非常喜欢户外活动。他聪明好学，已经学会了坐下、握手等基本指令。豆豆需要一个有足够空间和时间陪伴他的家庭。',
    images: [petImages[2], petImages[6]],
    status: 'available',
    featured: true,
    rescueStation: '北京阳光救助站',
    createdAt: '2024-03-25',
    location: '北京市海淀区',
    vaccinated: true,
    sterilized: true,
    dewormed: true,
  },
  {
    id: 'pet-004',
    name: '雪球',
    type: 'cat',
    breed: '波斯猫',
    gender: 'female',
    age: '3岁',
    description: '雪球是一只优雅的波斯猫，毛发如雪般洁白。她性格安静、温和，喜欢独处但也享受主人的抚摸。雪球适合喜欢安静的家庭领养。',
    images: [petImages[3], petImages[7]],
    status: 'available',
    featured: true,
    rescueStation: '深圳爱心救助中心',
    createdAt: '2024-04-01',
    location: '深圳市南山区',
    vaccinated: true,
    sterilized: true,
    dewormed: true,
  },
  {
    id: 'pet-005',
    name: '小柴',
    type: 'dog',
    breed: '柴犬',
    gender: 'male',
    age: '1岁',
    description: '小柴是一只可爱的柴犬，拥有标志性的微笑表情。他性格独立但也很忠诚，是非常好的伴侣犬。小柴已经完成了所有必要的医疗程序。',
    images: [petImages[4], petImages[0]],
    status: 'available',
    featured: false,
    rescueStation: '广州汪汪救助站',
    createdAt: '2024-04-05',
    location: '广州市天河区',
    vaccinated: true,
    sterilized: true,
    dewormed: true,
  },
  {
    id: 'pet-006',
    name: '奶糖',
    type: 'cat',
    breed: '英短蓝猫',
    gender: 'male',
    age: '2岁',
    description: '奶糖是一只胖乎乎的英短蓝猫，性格温顺，喜欢被人抱。他有点懒，喜欢睡觉，但也会在心情好的时候玩一下玩具。奶糖非常健康，已经绝育。',
    images: [petImages[5], petImages[3]],
    status: 'available',
    featured: false,
    rescueStation: '杭州喵星人救助站',
    createdAt: '2024-04-10',
    location: '杭州市西湖区',
    vaccinated: true,
    sterilized: true,
    dewormed: true,
  },
  {
    id: 'pet-007',
    name: '贝贝',
    type: 'dog',
    breed: '德国牧羊犬',
    gender: 'female',
    age: '2.5岁',
    description: '贝贝是一只聪明的德牧，非常忠诚，适合有养狗经验的家庭。她学习能力强，已经接受过基础训练。贝贝需要足够的运动量和智力刺激。',
    images: [petImages[6], petImages[4]],
    status: 'pending',
    featured: false,
    rescueStation: '成都宠物救助中心',
    createdAt: '2024-04-12',
    location: '成都市武侯区',
    vaccinated: true,
    sterilized: true,
    dewormed: true,
  },
  {
    id: 'pet-008',
    name: '布布',
    type: 'cat',
    breed: '布偶猫',
    gender: 'female',
    age: '1.5岁',
    description: '布布是一只美丽的布偶猫，拥有蓝色的眼睛和柔软的毛发。她性格温顺亲人，喜欢被人抚摸和抱着。布布非常健康，适合喜欢温柔猫咪的家庭。',
    images: [petImages[7], petImages[1]],
    status: 'adopted',
    featured: false,
    rescueStation: '南京爱心救助站',
    createdAt: '2024-03-10',
    location: '南京市鼓楼区',
    vaccinated: true,
    sterilized: true,
    dewormed: true,
  },
];

export const mockCrowdfundings: CrowdfundingProject[] = [
  {
    id: 'cf-001',
    title: '为流浪动物建立新的庇护所',
    description: '我们计划在北京建立一个新的流浪动物庇护所，可以容纳超过100只流浪动物。这个项目将包括动物宿舍、医疗室、活动区等设施。您的每一分捐款都将直接用于这些小生命的福祉。',
    goalAmount: 500000,
    currentAmount: 350000,
    backers: 245,
    images: [crowdfundingImages[0], crowdfundingImages[3]],
    status: 'active',
    deadline: '2024-06-30',
    createdAt: '2024-03-01',
    organizer: '北京阳光救助站',
    category: '基础设施',
    updates: [
      {
        id: 'update-001',
        title: '项目进展顺利',
        content: '感谢大家的支持！我们已经找到了合适的场地，正在进行前期规划。预计下个月开始施工。',
        createdAt: '2024-03-15',
      },
      {
        id: 'update-002',
        title: '设计方案已确定',
        content: '经过多次讨论和修改，庇护所的设计方案终于确定了。新庇护所将拥有现代化的设施，为流浪动物提供更好的生活环境。',
        createdAt: '2024-04-01',
      },
    ],
  },
  {
    id: 'cf-002',
    title: '救助受伤流浪动物医疗基金',
    description: '许多流浪动物在街头受伤或患病，急需医疗救助。本项目旨在为这些可怜的生命提供紧急医疗资金，包括手术、药品、康复治疗等。每一笔捐款都可能挽救一个生命。',
    goalAmount: 200000,
    currentAmount: 185000,
    backers: 523,
    images: [crowdfundingImages[1], crowdfundingImages[4]],
    status: 'active',
    deadline: '2024-05-15',
    createdAt: '2024-02-15',
    organizer: '上海咪咪之家',
    category: '医疗救助',
    updates: [
      {
        id: 'update-003',
        title: '已救助120只动物',
        content: '截至本月，我们已经使用这笔基金救助了120只受伤或患病的流浪动物。感谢所有爱心人士的支持！',
        createdAt: '2024-03-20',
      },
    ],
  },
  {
    id: 'cf-003',
    title: '为救助站筹集冬季取暖设备',
    description: '冬季即将来临，救助站需要为流浪动物准备取暖设备，让它们能够温暖过冬。本项目将采购取暖器、保暖垫、加厚窝具等设备。您的捐款将帮助毛孩子们度过寒冷的冬天。',
    goalAmount: 50000,
    currentAmount: 45000,
    backers: 189,
    images: [crowdfundingImages[2], crowdfundingImages[5]],
    status: 'active',
    deadline: '2024-10-30',
    createdAt: '2024-09-01',
    organizer: '成都宠物救助中心',
    category: '生活用品',
    updates: [],
  },
  {
    id: 'cf-004',
    title: '流浪动物绝育计划',
    description: '为了控制流浪动物数量，我们计划为社区内的流浪猫狗进行免费绝育手术。这不仅有助于减少流浪动物数量，也能改善它们的健康状况。您的支持将帮助更多流浪动物。',
    goalAmount: 100000,
    currentAmount: 98000,
    backers: 356,
    images: [crowdfundingImages[4], crowdfundingImages[0]],
    status: 'active',
    deadline: '2024-12-31',
    createdAt: '2024-01-01',
    organizer: '全国动物保护协会',
    category: '医疗救助',
    updates: [
      {
        id: 'update-004',
        title: '已完成500例绝育手术',
        content: '今年以来，我们已经为500只流浪动物完成了绝育手术。这将有效减少未来流浪动物的数量。',
        createdAt: '2024-04-10',
      },
    ],
  },
  {
    id: 'cf-005',
    title: '志愿者培训与装备采购',
    description: '为了更好地服务流浪动物，我们需要对志愿者进行专业培训，并采购必要的装备。本项目将用于培训课程、救援装备、防护服等物资采购。',
    goalAmount: 80000,
    currentAmount: 32000,
    backers: 98,
    images: [crowdfundingImages[5], crowdfundingImages[2]],
    status: 'active',
    deadline: '2024-08-15',
    createdAt: '2024-03-10',
    organizer: '广州汪汪救助站',
    category: '志愿者服务',
    updates: [],
  },
];

export const mockRescueStations: RescueStation[] = [
  {
    id: 'rs-001',
    name: '北京阳光救助站',
    address: '北京市朝阳区建国路88号',
    phone: '010-12345678',
    email: 'contact@ygshelter.com',
    description: '北京阳光救助站成立于2010年，致力于救助流浪动物，为它们寻找温暖的家。我们有专业的团队和完善的设施，已帮助超过1000只流浪动物找到新家。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=animal%20rescue%20shelter%20building%20with%20garden%20professional%20photo&image_size=square_hd',
    verified: true,
    petCount: 45,
    rating: 4.8,
  },
  {
    id: 'rs-002',
    name: '上海咪咪之家',
    address: '上海市浦东新区张江路100号',
    phone: '021-87654321',
    email: 'info@mimihome.org',
    description: '上海咪咪之家专注于流浪猫咪救助，为它们提供医疗、寄养和领养服务。我们有志愿者团队随时待命，救助需要帮助的猫咪。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20shelter%20cozy%20environment%20with%20cats%20professional%20photo&image_size=square_hd',
    verified: true,
    petCount: 62,
    rating: 4.9,
  },
  {
    id: 'rs-003',
    name: '深圳爱心救助中心',
    address: '深圳市南山区科技园路66号',
    phone: '0755-55556666',
    email: 'support@aixin.org',
    description: '深圳爱心救助中心是一家综合性动物救助机构，提供领养、寄养、医疗、教育等全方位服务。我们致力于推动人与动物和谐共处。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20animal%20rescue%20center%20facility%20professional%20photo&image_size=square_hd',
    verified: true,
    petCount: 38,
    rating: 4.7,
  },
  {
    id: 'rs-004',
    name: '广州汪汪救助站',
    address: '广州市天河区体育西路200号',
    phone: '020-77778888',
    email: 'hello@wangwang.org',
    description: '广州汪汪救助站专注于狗狗救助，特别是大型犬和工作犬。我们有专业的训犬师和兽医团队，确保每只狗狗都能健康快乐地找到新家。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dog%20rescue%20shelter%20outdoor%20play%20area%20professional%20photo&image_size=square_hd',
    verified: true,
    petCount: 29,
    rating: 4.6,
  },
];

export const mockTrackingItems: TrackingItem[] = [
  {
    id: 'track-001',
    type: 'adoption',
    title: '大黄的领养申请',
    status: 'in_progress',
    currentStep: 2,
    totalSteps: 5,
    steps: [
      { id: 'step-1', title: '提交申请', description: '领养申请表已提交', status: 'completed', date: '2024-04-10' },
      { id: 'step-2', title: '资格审核', description: '正在审核申请人资格', status: 'active', date: '2024-04-12' },
      { id: 'step-3', title: '预约家访', description: '安排家访时间', status: 'pending' },
      { id: 'step-4', title: '签订协议', description: '签订领养协议', status: 'pending' },
      { id: 'step-5', title: '完成领养', description: '将宠物带回家', status: 'pending' },
    ],
    createdAt: '2024-04-10',
    updatedAt: '2024-04-12',
    relatedId: 'pet-001',
  },
  {
    id: 'track-002',
    type: 'crowdfunding',
    title: '为流浪动物建立新庇护所',
    status: 'in_progress',
    currentStep: 2,
    totalSteps: 4,
    steps: [
      { id: 'step-1', title: '项目发布', description: '项目已发布并开始筹款', status: 'completed', date: '2024-03-01' },
      { id: 'step-2', title: '筹款进行中', description: '正在募集资金，已完成70%', status: 'active', date: '2024-03-15' },
      { id: 'step-3', title: '项目执行', description: '开始项目执行', status: 'pending' },
      { id: 'step-4', title: '项目完成', description: '项目圆满完成', status: 'pending' },
    ],
    createdAt: '2024-03-01',
    updatedAt: '2024-04-01',
    relatedId: 'cf-001',
  },
];

export const getFeaturedPets = (): Pet[] => {
  return mockPets.filter(pet => pet.featured && pet.status === 'available');
};

export const getActiveCrowdfundings = (): CrowdfundingProject[] => {
  return mockCrowdfundings.filter(cf => cf.status === 'active').slice(0, 3);
};

export const getAllPets = (): Pet[] => {
  return mockPets;
};

export const getPetById = (id: string): Pet | undefined => {
  return mockPets.find(pet => pet.id === id);
};

export const getAllCrowdfundings = (): CrowdfundingProject[] => {
  return mockCrowdfundings;
};

export const getCrowdfundingById = (id: string): CrowdfundingProject | undefined => {
  return mockCrowdfundings.find(cf => cf.id === id);
};

export const getRescueStations = (): RescueStation[] => {
  return mockRescueStations;
};

export const getTrackingItems = (): TrackingItem[] => {
  return mockTrackingItems;
};

export const getTrackingById = (id: string): TrackingItem | undefined => {
  return mockTrackingItems.find(item => item.id === id);
};
