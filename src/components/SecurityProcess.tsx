import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MessageSquare, Rocket, Activity, LucideIcon } from 'lucide-react';

const steps = [
  {
    num: '01',
    title: 'Security Consultation',
    desc: 'We listen to your needs and understand your unique security challenges.',
    Icon: MessageSquare,
  },
  {
    num: '02',
    title: 'Deployment',
    desc: 'Rapid and professional deployment of trained security personnel.',
    Icon: Rocket,
  },
  {
    num: '03',
    title: 'Continuous Monitoring',
    desc: 'Ongoing oversight, reporting, and plan adjustments as needed.',
    Icon: Activity,
  },
];

// Animation timing constants
const STEP_DUR  = 1.2;  // seconds between each dot glow
const GLOW_DUR  = 0.55; // how long each dot blazes
const TRAVEL_DUR = STEP_DUR - 0.15; // light travel time on each line segment
const CYCLE     = STEP_DUR * (steps.length - 1) + 1.8; // total loop length incl. pause

function StepText({ step, align }: { step: typeof steps[0]; align: 'left' | 'right' }) {
  return (
    <div className={align === 'right' ? 'text-right' : 'text-left'}>
      <p className={`gold-text text-[11px] font-bold uppercase tracking-[0.25em] mb-1 ${align === 'right' ? 'text-right' : 'text-left'}`}>
        Step {step.num}
      </p>
      <h3 className="text-foreground font-bold text-lg md:text-xl font-display leading-snug mb-1">
        {step.title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {step.desc}
      </p>
    </div>
  );
}

function StepIcon({ Icon }: { Icon: LucideIcon }) {
  return (
    <div
      className="w-16 h-16 md:w-[72px] md:h-[72px] rounded-2xl flex shadow-lg border border-border justify-center items-center"
      style={{ background: 'var(--step-icon-bg)' }}
    >
      <Icon className="w-7 h-7" style={{ color: '#38bdf8' }} strokeWidth={1.5} />
    </div>
  );
}

export function SecurityProcess() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(timelineRef, { once: false, margin: '-80px' });

  return (
    <section id="process" className="py-24 bg-muted relative z-10 border-y border-border overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">

        {/* Header */}
        <div className="text-center mb-20">
          <p className="gold-text text-xs font-bold uppercase tracking-[0.3em] mb-4">Protocol</p>
          <h2 className="text-4xl md:text-5xl font-display font-black text-foreground">
            Our Security <span className="gold-text">Process</span>
          </h2>
          <p className="text-muted-foreground mt-4 text-base max-w-lg mx-auto">
            A proven three-step approach to delivering uncompromising protection.
          </p>
        </div>

        {/* Timeline */}
        <div className="flex flex-col" ref={timelineRef}>
          {steps.map((step, index) => {
            const isLeft  = index % 2 === 0;
            const isFirst = index === 0;
            const isLast  = index === steps.length - 1;
            const { Icon } = step;

            // When this dot should glow (offset into cycle)
            const dotDelay    = index * STEP_DUR;
            // When the line BELOW this dot should start its travel
            const lineDelay   = dotDelay + 0.15;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="grid items-stretch"
                style={{ gridTemplateColumns: '1fr 40px 1fr' }}
              >
                {/* Left cell */}
                <div className="py-2 flex justify-end items-center pr-6">
                  {isLeft ? <StepText step={step} align="right" /> : <StepIcon Icon={Icon} />}
                </div>

                {/* ── Center column ── line-above · dot · line-below ── */}
                <div className="flex flex-col items-center">

                  {/* Line above dot (connects from previous dot downward) */}
                  {!isFirst && (
                    <div className="w-px flex-1 relative overflow-hidden"
                      style={{ background: 'rgba(56,189,248,0.12)' }}>
                      <motion.div
                        className="absolute left-0 w-full"
                        style={{
                          height: '45%',
                          background: 'linear-gradient(to bottom, transparent, #7dd3fc, #38bdf8, #7dd3fc, transparent)',
                          filter: 'blur(1px)',
                        }}
                        animate={isInView ? { top: ['-45%', '110%'] } : { top: '-45%' }}
                        transition={{
                          delay:       lineDelay - STEP_DUR,
                          duration:    TRAVEL_DUR,
                          repeat:      Infinity,
                          repeatDelay: CYCLE - TRAVEL_DUR,
                          ease:        'easeInOut',
                        }}
                      />
                    </div>
                  )}

                  {/* ── Checkpoint dot ── */}
                  <div className="relative flex items-center justify-center flex-shrink-0 my-0.5">
                    {/* Outer expanding ring */}
                    <motion.div
                      className="absolute rounded-full"
                      style={{ width: 32, height: 32, border: '1.5px solid #38bdf8' }}
                      animate={isInView ? {
                        scale:   [0.6, 1.6],
                        opacity: [0.7, 0],
                      } : { scale: 0.6, opacity: 0 }}
                      transition={{
                        delay:       dotDelay,
                        duration:    GLOW_DUR,
                        repeat:      Infinity,
                        repeatDelay: CYCLE - GLOW_DUR,
                        ease:        'easeOut',
                      }}
                    />
                    {/* Core dot */}
                    <motion.div
                      className="w-4 h-4 rounded-full border-2 z-10 relative"
                      style={{ backgroundColor: '#38bdf8', borderColor: '#7dd3fc' }}
                      animate={isInView ? {
                        scale: [1, 1.45, 1],
                        boxShadow: [
                          '0 0 4px 1px rgba(56,189,248,0.25)',
                          '0 0 18px 6px rgba(56,189,248,0.95), 0 0 36px 12px rgba(56,189,248,0.4)',
                          '0 0 4px 1px rgba(56,189,248,0.25)',
                        ],
                      } : {
                        scale: 1,
                        boxShadow: '0 0 4px 1px rgba(56,189,248,0.25)',
                      }}
                      transition={{
                        delay:       dotDelay,
                        duration:    GLOW_DUR,
                        repeat:      Infinity,
                        repeatDelay: CYCLE - GLOW_DUR,
                        ease:        'easeInOut',
                      }}
                    />
                  </div>

                  {/* Line below dot */}
                  {!isLast && (
                    <div className="w-px flex-1 relative overflow-hidden"
                      style={{ background: 'rgba(56,189,248,0.12)' }}>
                      <motion.div
                        className="absolute left-0 w-full"
                        style={{
                          height: '45%',
                          background: 'linear-gradient(to bottom, transparent, #7dd3fc, #38bdf8, #7dd3fc, transparent)',
                          filter: 'blur(1px)',
                        }}
                        animate={isInView ? { top: ['-45%', '110%'] } : { top: '-45%' }}
                        transition={{
                          delay:       lineDelay,
                          duration:    TRAVEL_DUR,
                          repeat:      Infinity,
                          repeatDelay: CYCLE - TRAVEL_DUR,
                          ease:        'easeInOut',
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Right cell */}
                <div className="py-2 flex justify-start items-center pl-6">
                  {!isLeft ? <StepText step={step} align="left" /> : <StepIcon Icon={Icon} />}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
