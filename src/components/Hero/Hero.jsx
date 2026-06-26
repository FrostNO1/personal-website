import { useEffect, useRef } from 'react'
import styles from './Hero.module.css'

function ParticleBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationId
    let particles = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    class Particle {
      constructor() {
        this.reset()
      }
      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 1.5 + 0.5
        this.speedX = (Math.random() - 0.5) * 0.3
        this.speedY = (Math.random() - 0.5) * 0.3
        this.opacity = Math.random() * 0.5 + 0.1
        this.pulse = Math.random() * Math.PI * 2
      }
      update() {
        this.x += this.speedX
        this.y += this.speedY
        this.pulse += 0.01
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
          this.reset()
        }
      }
      draw() {
        const alpha = this.opacity * (0.5 + Math.sin(this.pulse) * 0.5)
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(79, 143, 255, ${alpha})`
        ctx.fill()
      }
    }

    const init = () => {
      resize()
      const count = Math.floor((canvas.width * canvas.height) / 12000)
      particles = Array.from({ length: count }, () => new Particle())
    }

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(79, 143, 255, ${0.06 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.update()
        p.draw()
      })
      drawConnections()
      animationId = requestAnimationFrame(animate)
    }

    init()
    animate()
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className={styles.canvas} />
}

function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <ParticleBackground />
      <div className={styles.gradientOrb1} />
      <div className={styles.gradientOrb2} />
      
      <div className={styles.content}>
        <div className={styles.tag}>
          <span className={styles.tagDot} />
          <span>Available for opportunities</span>
        </div>
        
        <h1 className={styles.title}>
          <span className={styles.name}>闫晨宇</span>
          <span className={styles.role}>战略运营 × AI实践者</span>
        </h1>
        
        <p className={styles.subtitle}>
          从地质工程师到战略运营，以数据驱动决策，用AI赋能业务增长
        </p>

        <div className={styles.actions}>
          <a href="#projects" className={styles.primaryBtn}>
            查看项目
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#about" className={styles.secondaryBtn}>
            了解更多
          </a>
        </div>

        <div className={styles.scrollIndicator}>
          <div className={styles.scrollLine} />
        </div>
      </div>
    </section>
  )
}

export default Hero
