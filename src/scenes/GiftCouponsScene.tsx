import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ConfettiBurst } from '../components/ConfettiBurst'
import { SceneHeader } from '../components/SceneHeader'
import { SceneNav } from '../components/SceneNav'
import { useBirthday } from '../state/BirthdayContext'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { sounds } from '../audio/soundEngine'
import type { GiftCouponConfig } from '../data/birthday'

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
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleClick()}
      aria-label={coupon.title}
      aria-expanded={isOpened || localState === 'opened'}
      style={{
        perspective: '1000px',
      }}
    >
      {!isOpened && localState === 'closed' ? (
        <motion.div
          className="gift-box-closed paper paper-stitched"
          initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{
            width: '100%',
            minHeight: 200,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            padding: '32px 24px',
            cursor: 'pointer',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="coupon-emoji"
            style={{
              fontSize: '4rem',
              lineHeight: 1,
              marginBottom: 16,
              filter: 'drop-shadow(0 4px 12px rgba(232,143,167,0.2))',
              display: 'inline-block',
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
              marginBottom: 12,
              lineHeight: 1.3,
            }}
          >
            {coupon.title}
          </h3>
          <motion.div
            className="tap-hint"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: [0.5, 1, 0.5], y: [0, -4, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              fontSize: '0.9rem',
              color: 'var(--ink-soft)',
              fontFamily: 'var(--font-hand-readable)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
            }}
          >
            <span className="bounce">🎁</span>
            Tap to open
          </motion.div>
        </motion.div>
      ) : (
        <AnimatePresence>
          <motion.div
            key={coupon.id}
            className="gift-card paper paper-stitched opened"
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: '100%',
              minHeight: 200,
              padding: '32px 24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center',
              position: 'relative',
            }}
          >
            <div
              className="gift-card-emoji float-gentle"
              style={{
                fontSize: '3.5rem',
                lineHeight: 1,
                marginBottom: 16,
                display: 'inline-block',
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
                maxWidth: '90%',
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
                padding: '10px 18px',
                background: 'linear-gradient(135deg, var(--blush), var(--rose))',
                borderRadius: 50,
                color: 'white',
                fontSize: '0.9rem',
                fontWeight: 500,
                fontFamily: 'var(--font-hand-readable)',
                boxShadow: '0 4px 14px -4px rgba(232,143,167,0.5)',
                border: '1px solid rgba(255,255,255,0.2)',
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

      <div className="gift-coupons-grid card-grid cols-2" style={{ marginTop: 24 }} role="list" aria-label="Birthday gifts">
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