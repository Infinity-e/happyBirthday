import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ConfettiBurst } from '../components/ConfettiBurst'
import { SceneHeader } from '../components/SceneHeader'
import { SceneNav } from '../components/SceneNav'
import { useBirthday } from '../state/BirthdayContext'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { sounds } from '../audio/soundEngine'
import type { GiftCouponConfig } from '../data/birthday'

const gradientStyles = [
  'linear-gradient(135deg, #FF9A9E 0%, #FECFEF 50%, #FECFEF 100%)',
  'linear-gradient(135deg, #A8E6CF 0%, #DCEDC1 50%, #FFD3B6 100%)',
  'linear-gradient(135deg, #FFD3B6 0%, #FFAAAA 50%, #FF8C94 100%)',
  'linear-gradient(135deg, #C9E4FF 0%, #A8D0E6 50%, #FFD3B6 100%)',
  'linear-gradient(135deg, #E0C3FC 0%, #8EC5FC 50%, #E0C3FC 100%)',
  'linear-gradient(135deg, #FFF0B2 0%, #FFD3B6 50%, #FFAAAA 100%)',
  'linear-gradient(135deg, #B2FEFA 0%, #0ED2F7 50%, #B2FEFA 100%)',
  'linear-gradient(135deg, #FAD0C4 0%, #FFD1FF 50%, #FAD0C4 100%)',
]

interface GiftBoxItemProps {
  coupon: GiftCouponConfig
  index: number
  onOpen: (id: string) => void
  openedIds: string[]
  reducedMotion: boolean
  soundOn: boolean
}

function GiftBoxItem({ coupon, index, onOpen, openedIds, reducedMotion, soundOn }: GiftBoxItemProps) {
  const isOpened = openedIds.includes(coupon.id)
  const [localState, setLocalState] = useState<'closed' | 'opening' | 'opened'>('closed')
  const cardGradient = gradientStyles[index % gradientStyles.length]

  const handleClick = () => {
    if (isOpened || localState !== 'closed') return
    setLocalState('opening')
    if (soundOn) sounds.chime()
    window.setTimeout(() => {
      setLocalState('opened')
      if (soundOn) sounds.unfold()
      onOpen(coupon.id)
    }, reducedMotion ? 100 : 600)
  }

  return (
    <motion.div
      className="gift-coupon-item"
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, scale: 1.015, boxShadow: '0 20px 40px -10px rgba(0,0,0,0.15)' }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleClick()}
      aria-label={coupon.title}
      aria-expanded={isOpened || localState === 'opened'}
      style={{
        background: isOpened ? 'var(--paper)' : cardGradient,
        borderRadius: 20,
        padding: '28px 24px',
        boxShadow: '0 8px 30px -8px rgba(0,0,0,0.08)',
        border: '1px solid rgba(255,255,255,0.3)',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        minHeight: 200,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      {!isOpened && localState === 'closed' ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ width: '100%' }}
        >
          <div
            className="coupon-emoji"
            style={{
              fontSize: '4rem',
              lineHeight: 1,
              marginBottom: 16,
              filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.1))',
            }}
            aria-hidden="true"
          >
            {coupon.emoji}
          </div>
          <h3
            className="serif"
            style={{
              fontSize: '1.4rem',
              fontWeight: 600,
              color: '#2D2D2D',
              marginBottom: 12,
              lineHeight: 1.3,
            }}
          >
            {coupon.title}
          </h3>
          <motion.div
            className="tap-hint"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: [0.6, 1, 0.6], y: [0, -4, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              fontSize: '0.85rem',
              color: 'rgba(45,45,45,0.5)',
              fontFamily: 'var(--font-hand-readable)',
            }}
          >
            Tap to open 🎁
          </motion.div>
        </motion.div>
      ) : (
        <AnimatePresence>
          <motion.div
            key={coupon.id}
            className="gift-card-modern"
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: '100%',
              background: 'var(--paper)',
              borderRadius: 20,
              padding: '28px 24px',
              boxShadow: '0 12px 40px -10px rgba(0,0,0,0.12)',
              border: '1px solid rgba(245,199,210,0.3)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              className="gift-card-emoji"
              style={{
                fontSize: '3.5rem',
                lineHeight: 1,
                marginBottom: 16,
                display: 'inline-block',
                animation: 'float 3s ease-in-out infinite',
              }}
              aria-hidden="true"
            >
              {coupon.emoji}
            </div>
            <h3
              className="serif"
              style={{
                fontSize: '1.4rem',
                fontWeight: 600,
                color: 'var(--ink)',
                marginBottom: 14,
                lineHeight: 1.3,
              }}
            >
              {coupon.title}
            </h3>
            <p
              className="handwriting"
              style={{
                fontSize: '1.05rem',
                lineHeight: 1.6,
                color: 'var(--ink)',
                marginBottom: 20,
              }}
            >
              {coupon.detail}
            </p>
            <div
              className="gift-card-tag"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 16px',
                background: 'linear-gradient(135deg, var(--blush), var(--rose))',
                borderRadius: 50,
                color: 'white',
                fontSize: '0.85rem',
                fontWeight: 500,
                fontFamily: 'var(--font-hand-readable)',
                boxShadow: '0 4px 14px -4px rgba(232,143,167,0.5)',
              }}
            >
              <span style={{ fontFamily: 'var(--font-hand)' }}>From Vipin 💛</span>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </motion.div>
  )
}

export function GiftCouponsScene() {
  const { config, markComplete, next, back, soundOn } = useBirthday()
  const reducedMotion = useReducedMotion()
  const [openedIds, setOpenedIds] = useState<string[]>([])
  const [showConfetti, setShowConfetti] = useState(false)

  const handleOpen = (id: string) => {
    setOpenedIds((prev) => [...prev, id])
    if (openedIds.length + 1 === config.coupons.length) {
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 3000)
    }
  }

  return (
    <section aria-label="Birthday gifts">
      <ConfettiBurst trigger={showConfetti} colors={['#F5C7D2', '#E7C58A', '#B8D8BA', '#FFF8F0', '#E88FA7']} pieceCount={80} />

      <SceneHeader
        kicker={config.scenes[7].kicker}
        title={config.scenes[7].title}
        subtitle="Eight small promises. No strings. No pressure. Just little ways I'd love to show appreciation — if and when you'd enjoy them."
      />

      <div className="gift-coupons-grid" style={{ marginTop: 24 }} role="list" aria-label="Birthday gifts">
        {config.coupons.map((coupon, i) => (
          <GiftBoxItem
            key={coupon.id}
            coupon={coupon}
            index={i}
            onOpen={handleOpen}
            openedIds={openedIds}
            reducedMotion={reducedMotion}
            soundOn={soundOn}
          />
        ))}
      </div>

      <motion.p
        className="coupons-note handwriting"
        style={{ textAlign: 'center', color: 'var(--ink-soft)', marginTop: 24, fontSize: '1.1rem', maxWidth: 500, margin: '24px auto 0' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {config.couponsNote}
      </motion.p>

      <SceneNav
        onBack={back}
        onSkip={() => {
          markComplete('giftCoupons')
          next()
        }}
        onContinue={() => {
          markComplete('giftCoupons')
          next()
        }}
      />
    </section>
  )
}