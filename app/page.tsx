import HeroSection from '@/components/HeroSection'
import CourseSection from '@/components/CourseSection'
import BenefitsSection from '@/components/BenefitsSection'
import CurriculumSection from '@/components/CurriculumSection'
import ProjectSection from '@/components/ProjectSection'
import SelectionSection from '@/components/SelectionSection'
import CareerSupportSection from '@/components/CareerSupportSection'
import LocationSection from '@/components/LocationSection'
import FAQSection from '@/components/FAQSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* 섹션 1: 히어로 */}
      <HeroSection />
      
      {/* 섹션 2: 교육 과정 소개 + 모집 개요 */}
      <CourseSection />
      
      {/* 섹션 3: 교육 혜택 */}
      <BenefitsSection />
      
      {/* 섹션 4: 수료생 인터뷰 + 커리큘럼 */}
      <CurriculumSection />
      
      {/* 섹션 5: 최종 프로젝트 + 프로그램 소개 */}
      <ProjectSection />
      
      {/* 섹션 6: 선발 과정 + 수강생 후기 */}
      <SelectionSection />
      
      {/* 섹션 7: 취업 지원 서비스 */}
      <CareerSupportSection />
      
      {/* 섹션 8: 교육 장소 */}
      <LocationSection />
      
      {/* 섹션 9: FAQ */}
      <FAQSection />
      
      {/* 섹션 10: 문의하기 */}
      <ContactSection />
      
      {/* 푸터 */}
      <Footer />
    </main>
  )
}
