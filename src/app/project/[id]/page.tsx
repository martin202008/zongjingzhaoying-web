'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { MapPin, ArrowRight, Building2, CheckCircle, Phone, Sparkles, Users, Store, Home } from 'lucide-react'

// Project details data - independent from 招赢 system
const projectsData: Record<number, {
  name: string
  subtitle: string
  city: string
  address: string
  totalArea: string
  businessType: string
  coverImage: string
  description: string
  highlights: string[]
  features: { icon: typeof Building2; text: string }[]
  location: string
  target: string[]
  status: string
}> = {
  14: {
    name: '中翔生活广场',
    subtitle: '社区商业标杆',
    city: '苏州',
    address: '相城区相城大道',
    totalArea: '30,000㎡',
    businessType: '综合商业+社区服务',
    coverImage: '/images/projects/中翔生活广场.png',
    description: '集餐饮、大健康、茶叶为一体的综合商业体，为周边居民提供高品质生活服务。项目位于相城大道核心位置，交通便利，客流密集。',
    highlights: ['社区商业标杆', '品质生活服务', '餐饮美食聚集'],
    features: [
      { icon: Store, text: '品牌餐饮聚集' },
      { icon: Users, text: '社区服务配套' },
      { icon: Home, text: '大健康产业' },
    ],
    location: '苏州市相城区相城大道',
    target: ['餐饮品牌', '健康服务', '茶叶文化', '社区配套'],
    status: '运营成熟',
  },
  15: {
    name: '中翔时尚广场',
    subtitle: '时尚商业中心',
    city: '苏州',
    address: '相城区嘉元路',
    totalArea: '72,000㎡',
    businessType: '综合商业+金融+教育',
    coverImage: '/images/projects/中翔时尚广场.jpg',
    description: '综合商业+金融+教育业态，融合传统与现代商业元素，打造区域商业新地标。项目涵盖购物、餐饮、娱乐、文化体验等多元业态。',
    highlights: ['72,000㎡大体量', '金融配套完善', '教育资源丰富'],
    features: [
      { icon: Store, text: '综合购物中心' },
      { icon: Building2, text: '金融服务配套' },
      { icon: Users, text: '教育培训基地' },
    ],
    location: '苏州市相城区嘉元路',
    target: ['零售品牌', '金融机构', '教育培训', '餐饮美食'],
    status: '招商进行中',
  },
  16: {
    name: '中翔黄埭广场',
    subtitle: '社区邻里中心',
    city: '苏州',
    address: '相城区黄埭镇',
    totalArea: '53,000㎡',
    businessType: '综合商业+社区服务',
    coverImage: '/images/projects/中翔黄埭广场.jpg',
    description: '综合商业+社区服务，聚焦周边社区居民日常生活需求，打造社区商业标杆。以"家庭生活服务"为核心，集购物、餐饮、休闲、社区服务为一体。',
    highlights: ['53,000㎡商业面积', '社区邻里中心', '家庭生活服务'],
    features: [
      { icon: Home, text: '社区配套完善' },
      { icon: Users, text: '家庭消费聚焦' },
      { icon: Store, text: '餐饮美食聚集' },
    ],
    location: '苏州市相城区黄埭镇',
    target: ['社区餐饮', '家庭消费', '生活服务', '休闲娱乐'],
    status: '招商进行中',
  },
  17: {
    name: '中翔甪直广场',
    subtitle: '水乡特色商业',
    city: '苏州',
    address: '吴中区甪直镇',
    totalArea: '42,000㎡',
    businessType: '综合商业+社区服务',
    coverImage: '/images/projects/中翔甪直广场.jpg',
    description: '综合商业+社区服务，融合传统与现代商业元素，打造水乡特色商业中心。涵盖购物、餐饮、娱乐、文化体验等多元业态。',
    highlights: ['42,000㎡商业面积', '水乡文化特色', '多元业态融合'],
    features: [
      { icon: Store, text: '品牌丰富多元' },
      { icon: Users, text: '水乡文化体验' },
      { icon: Building2, text: '社区服务配套' },
    ],
    location: '苏州市吴中区甪直镇',
    target: ['特色餐饮', '文化体验', '社区配套', '零售品牌'],
    status: '招商进行中',
  },
  18: {
    name: '中翔周庄广场',
    subtitle: '景区配套商业',
    city: '无锡',
    address: '江阴市周庄镇',
    totalArea: '66,000㎡',
    businessType: '综合商业+社区服务',
    coverImage: '/images/projects/中翔周庄广场.png',
    description: '综合商业+社区服务，依托周庄旅游景区资源，打造景区配套商业。特色餐饮与文化体验相结合，吸引旅游客群。',
    highlights: ['66,000㎡大体量', '景区商业配套', '文旅融合发展'],
    features: [
      { icon: Store, text: '特色餐饮聚集' },
      { icon: Users, text: '文化体验空间' },
      { icon: Building2, text: '旅游客群服务' },
    ],
    location: '无锡市江阴市周庄镇',
    target: ['旅游餐饮', '文化体验', '特色零售', '服务配套'],
    status: '招商进行中',
  },
}

export default function ProjectDetailPage() {
  const params = useParams()
  const id = Number(params.id)
  const project = projectsData[id]

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#F4F7F6' }}>
        <div className="text-center">
          <div className="text-5xl mb-4">🔍</div>
          <p className="text-base mb-4" style={{ color: '#4A5E5C' }}>项目不存在</p>
          <Link href="/" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm" style={{ background: '#1E40AF', color: 'white' }}>
            返回首页
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen" style={{ background: '#F8FAFC' }}>
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={project.coverImage}
            alt={project.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(30,64,175,0.4), rgba(30,64,175,0.7))' }} />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center max-w-3xl px-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4" style={{ background: 'rgba(255,255,255,0.2)' }}>
              <Sparkles className="w-4 h-4 text-white" />
              <span className="text-white text-sm">{project.businessType}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">{project.name}</h1>
            <p className="text-xl text-white/80 mb-4">{project.subtitle}</p>
            <div className="flex items-center justify-center gap-2 text-white/70">
              <MapPin className="w-5 h-5" style={{ color: '#F97316' }} />
              <span>{project.location}</span>
            </div>
          </div>
        </div>
        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-24" style={{ background: 'linear-gradient(to top, #F8FAFC, transparent)' }} />
      </section>

      {/* Main Content */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10 pb-16">
        {/* Quick Info Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: '1px solid #E2E8F0' }}>
            <div className="flex items-center gap-2 mb-2">
              <Building2 className="w-4 h-4" style={{ color: '#1E40AF' }} />
              <span className="text-sm" style={{ color: '#64748B' }}>总面积</span>
            </div>
            <p className="text-xl font-bold" style={{ color: '#0F172A' }}>{project.totalArea}</p>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: '1px solid #E2E8F0' }}>
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-4 h-4" style={{ color: '#1E40AF' }} />
              <span className="text-sm" style={{ color: '#64748B' }}>城市</span>
            </div>
            <p className="text-xl font-bold" style={{ color: '#0F172A' }}>{project.city}</p>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: '1px solid #E2E8F0' }}>
            <div className="flex items-center gap-2 mb-2">
              <Store className="w-4 h-4" style={{ color: '#1E40AF' }} />
              <span className="text-sm" style={{ color: '#64748B' }}>业态</span>
            </div>
            <p className="text-lg font-bold" style={{ color: '#0F172A' }}>{project.businessType.split('+')[0]}</p>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: '1px solid #E2E8F0' }}>
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-4 h-4" style={{ color: '#1E40AF' }} />
              <span className="text-sm" style={{ color: '#64748B' }}>状态</span>
            </div>
            <p className="text-xl font-bold" style={{ color: '#0F172A' }}>{project.status}</p>
          </div>
        </div>

        {/* Project Description */}
        <div className="bg-white rounded-2xl p-8 mb-8" style={{ border: '1px solid #E2E8F0' }}>
          <h2 className="text-2xl font-bold mb-4" style={{ color: '#0F172A' }}>项目介绍</h2>
          <div className="w-12 h-1 mb-6" style={{ background: '#1E40AF' }} />
          <p className="text-lg leading-relaxed" style={{ color: '#475569' }}>{project.description}</p>
        </div>

        {/* Features & Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Highlights */}
          <div className="bg-white rounded-2xl p-8" style={{ border: '1px solid #E2E8F0' }}>
            <h2 className="text-xl font-bold mb-4" style={{ color: '#0F172A' }}>项目亮点</h2>
            <div className="w-12 h-1 mb-6" style={{ background: '#1E40AF' }} />
            <div className="space-y-4">
              {project.highlights.map((highlight, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#EEF2FF' }}>
                    <CheckCircle className="w-4 h-4" style={{ color: '#1E40AF' }} />
                  </div>
                  <span className="text-base" style={{ color: '#475569' }}>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="bg-white rounded-2xl p-8" style={{ border: '1px solid #E2E8F0' }}>
            <h2 className="text-xl font-bold mb-4" style={{ color: '#0F172A' }}>业态配置</h2>
            <div className="w-12 h-1 mb-6" style={{ background: '#1E40AF' }} />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.features.map((feature, i) => (
                <div key={i} className="flex flex-col items-center text-center p-4 rounded-xl" style={{ background: '#F8FAFC' }}>
                  <feature.icon className="w-8 h-8 mb-2" style={{ color: '#1E40AF' }} />
                  <span className="text-sm font-medium" style={{ color: '#0F172A' }}>{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Target Brands */}
        <div className="bg-white rounded-2xl p-8 mb-8" style={{ border: '1px solid #E2E8F0' }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: '#0F172A' }}>招商业态</h2>
          <div className="w-12 h-1 mb-6" style={{ background: '#1E40AF' }} />
          <div className="flex flex-wrap gap-3">
            {project.target.map((t, i) => (
              <span key={i} className="px-4 py-2 rounded-full text-sm font-medium" style={{ background: '#EEF2FF', color: '#1E40AF' }}>
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="rounded-2xl p-10 text-center" style={{ background: 'linear-gradient(135deg, #1E40AF 0%, #1E3A8A 100%)' }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4" style={{ background: 'rgba(255,255,255,0.15)' }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#4ade80' }}></span>
            <span className="text-xs text-white/80">{project.status}</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">对该项目感兴趣？</h3>
          <p className="text-white/60 text-base mb-6">立即提交入驻申请，专业团队将在24小时内与您联系</p>
          <Link href="/system/apply" className="inline-flex items-center gap-2 bg-white px-8 py-4 rounded-xl font-semibold text-sm shadow-lg hover:shadow-xl transition-shadow" style={{ color: '#1E40AF' }}>
            <Phone className="w-5 h-5" />
            立即咨询
          </Link>
        </div>
      </div>
    </div>
  )
}