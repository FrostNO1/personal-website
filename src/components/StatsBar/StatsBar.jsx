import { useScrollAnimation, useCountUp } from '../../hooks/useScrollAnimation'
import styles from './StatsBar.module.css'

const stats = [
  { number: 1000, suffix: '万+', label: '首年营收', prefix: '' },
  { number: 50, suffix: '%+', label: '项目落地率提升', prefix: '+' },
  { number: 1.8, suffix: '万粉', label: '新媒体0→1', prefix: '', isDecimal: true },
  { number: 19, suffix: '名', label: '10个月开发客户', prefix: '' },
]

function StatItem({ stat, index }) {
  const [ref, isVisible] = useScrollAnimation(0.3)
  const count = useCountUp(
    stat.isDecimal ? stat.number * 10 : stat.number,
    2000,
    isVisible
  )
  
  const displayValue = stat.isDecimal 
    ? (count / 10).toFixed(1) 
    : count

  return (
    <div 
      ref={ref}
      className={`${styles.statItem} ${isVisible ? styles.visible : ''}`}
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      <div className={styles.statNumber}>
        <span className={styles.statPrefix}>{stat.prefix}</span>
        <span className={styles.statValue}>{displayValue}</span>
        <span className={styles.statSuffix}>{stat.suffix}</span>
      </div>
      <div className={styles.statLabel}>{stat.label}</div>
      <div className={styles.statLine} />
    </div>
  )
}

function StatsBar() {
  return (
    <section id="stats" className={styles.statsSection}>
      <div className={styles.statsContainer}>
        <div className={styles.statsGrid}>
          {stats.map((stat, index) => (
            <StatItem key={index} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsBar
