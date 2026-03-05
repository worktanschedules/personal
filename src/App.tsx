import { Hero } from './components/Hero'
import { Works } from './components/Works'
import { ProjectTimeline } from './components/ProjectTimeline'
import { Contact } from './components/Contact'

/**
 * 根组件 - 个人作品集
 * 按 TECH_DESIGN 挂载 Header、Hero、About、Projects、Contact、Footer
 */
function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <main>
        <Hero
          title="你的名字"
          welcome="欢迎来到我的作品集"
          intro="这里展示我的项目经历与作品，期待与您交流。"
          avatarAlt="个人头像"
        />
        <Works />
        <ProjectTimeline />
        <Contact />
      </main>
    </div>
  )
}

export default App
