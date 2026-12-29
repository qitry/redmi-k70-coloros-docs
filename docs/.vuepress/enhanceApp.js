// 滑到「恭喜你，刷机成功！」章节时放彩带并弹出祝贺提示（每页只触发一次）
import confetti from 'canvas-confetti'

// 用 window 标记防双倍触发（afterEach 可能多次触发）
const celebrated = () => window.__k70Celebrated
const markCelebrated = () => { window.__k70Celebrated = true }
let observer = null

function celebrate() {
  if (celebrated()) return
  markCelebrated()

  const duration = 2500
  const end = Date.now() + duration
  ;(function frame() {
    confetti({ particleCount: 6, angle: 60, spread: 60, origin: { x: 0, y: 0.7 } })
    confetti({ particleCount: 6, angle: 120, spread: 60, origin: { x: 1, y: 0.7 } })
    if (Date.now() < end) requestAnimationFrame(frame)
  })()
  confetti({ particleCount: 160, spread: 100, origin: { y: 0.6 } })

  const toast = document.createElement('div')
  toast.className = 'celebrate-toast'
  toast.innerHTML = '<strong>恭喜你，刷机完成！</strong><span>感谢购买，祝使用愉快</span>'
  document.body.appendChild(toast)
  requestAnimationFrame(() => toast.classList.add('show'))
  setTimeout(() => {
    toast.classList.remove('show')
    setTimeout(() => toast.remove(), 500)
  }, 4500)
}

function watchHeading() {
  if (observer) observer.disconnect()
  const heading = document.getElementById('恭喜你-刷机成功')
  if (!heading) return
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        observer.disconnect()
        celebrate()
      }
    },
    { threshold: 0.4 }
  )
  observer.observe(heading)
}

export default ({ router }) => {
  if (typeof window === 'undefined') return
  router.afterEach(() => {
    // 等页面渲染完成再找标题
    setTimeout(watchHeading, 300)
  })
}
