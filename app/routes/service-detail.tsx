import { useParams, Link } from "react-router";
import { useState } from "react";
import styles from "./services.module.css";
import { serviceDetails } from "../data/content";
import ProjectWizard from "../components/ProjectWizard";
import Footer from "../components/Footer";
import { ArrowRight, CheckCircle, Bot, Layers, BrainCircuit } from "lucide-react";

export default function ServicePage() {
    const { slug } = useParams();
    const [isWizardOpen, setIsWizardOpen] = useState(false);

    const service = serviceDetails[slug as keyof typeof serviceDetails];

    if (!service) {
        return (
            <div className={styles.page}>
                <div className={styles.container} style={{ textAlign: "center", padding: "10rem 0" }}>
                    <h1>Service Not Found</h1>
                    <Link to="/" className={styles.backLink}>← Back Home</Link>
                </div>
                <Footer />
            </div>
        );
    }

    // Visual Mockup Components

    // 1. Neural Nexus (AI Automation)
    const NeuralNexus = () => (
        <div className={styles.neuralContainer}>
            <div className={styles.neuralOrbit}>
                <div className={styles.neuralDot}></div>
            </div>
            <div className={styles.neuralOrbit}>
                <div className={styles.neuralDot} style={{ animationDelay: '-2s' }}></div>
            </div>
            <div className={styles.connectionLine} style={{ transform: 'rotate(0deg)' }}></div>
            <div className={styles.connectionLine} style={{ transform: 'rotate(120deg)' }}></div>
            <div className={styles.connectionLine} style={{ transform: 'rotate(240deg)' }}></div>
            <div className={styles.neuralNode}>
                <BrainCircuit className={styles.neuralIcon} />
            </div>
        </div>
    );

    // 2. Floating Interface (UI/UX)
    const FloatingInterface = () => (
        <div className={styles.interfaceContainer}>
            <div className={styles.interfaceGroup}>
                <div className={`${styles.floatingLayer} ${styles.layerBase}`}>
                    <div className={styles.skeletonCircle}></div>
                    <div className={styles.skeletonLine} style={{ width: '60%' }}></div>
                    <div className={styles.skeletonLine}></div>
                    <div className={styles.skeletonLine}></div>
                </div>
                <div className={`${styles.floatingLayer} ${styles.layerMid}`}>
                    <div style={{ display: 'flex', gap: 10 }}>
                        <div className={styles.skeletonCircle} style={{ width: 30, height: 30 }}></div>
                        <div className={styles.skeletonLine} style={{ width: '50%' }}></div>
                    </div>
                </div>
                <div className={`${styles.floatingLayer} ${styles.layerTop}`}>
                    Interactive
                </div>
            </div>
        </div>
    );

    // 3. Code Stream (Software) - Keeping existing style but cleaner
    const CodeMockup = () => (
        <div className={`${styles.mockup} ${styles.codeMockup}`}>
            <span className={styles.codeLine}><span className={styles.keyword}>import</span> {`{ performance }`} <span className={styles.keyword}>from</span> <span className={styles.string}>"@parionyx/core"</span>;</span>
            <span className={styles.codeLine}><span className={styles.keyword}>async function</span> <span className={styles.func}>scaleSystem</span>() {`{`}</span>
            <span className={styles.codeLine}>  <span className={styles.keyword}>const</span> load = <span className={styles.keyword}>await</span> performance.check();</span>
            <span className={styles.codeLine}>  <span className={styles.keyword}>if</span> (load &gt; 90) <span className={styles.keyword}>return</span> <span className={styles.string}>"Auto-scaling..."</span>;</span>
            <span className={styles.codeLine}>  <span className={styles.keyword}>await</span> system.optimize();</span>
            <span className={styles.codeLine}>{`}`}</span>
        </div>
    );

    // 4. Dashboard (CRM) - Keeping existing
    const DashboardMockup = () => (
        <div className={`${styles.mockup} ${styles.dashboardMockup}`}>
            <div className={styles.dashSidebar}>
                <div style={{ width: 30, height: 30, background: '#0ea5e9', borderRadius: 8, marginBottom: 20 }}></div>
                <div style={{ height: 10, background: '#e2e8f0', marginBottom: 10 }}></div>
                <div style={{ height: 10, background: '#e2e8f0', marginBottom: 10 }}></div>
                <div style={{ height: 10, background: '#e2e8f0', marginBottom: 10 }}></div>
            </div>
            <div className={styles.dashContent}>
                <div className={styles.dashCard}>
                    <h4 style={{ marginBottom: 10, fontSize: '0.9rem' }}>Active Users</h4>
                    <div className={`${styles.bar} ${styles.long}`}></div>
                </div>
                <div className={styles.dashCard}>
                    <h4 style={{ marginBottom: 10, fontSize: '0.9rem' }}>Revenue</h4>
                    <div className={styles.bar}></div>
                </div>
                <div className={styles.dashCard} style={{ gridColumn: '1/-1' }}>
                    <h4 style={{ marginBottom: 10, fontSize: '0.9rem' }}>Performance</h4>
                    <div style={{ display: 'flex', gap: 5, alignItems: 'flex-end', height: 100 }}>
                        <div style={{ width: '20%', height: '40%', background: '#cbd5e1' }}></div>
                        <div style={{ width: '20%', height: '60%', background: '#94a3b8' }}></div>
                        <div style={{ width: '20%', height: '30%', background: '#cbd5e1' }}></div>
                        <div style={{ width: '20%', height: '80%', background: '#0ea5e9' }}></div>
                    </div>
                </div>
            </div>
        </div>
    );

    // New Stripe-Inspired Component
    const StripeTechSection = () => {
        const [activeStep, setActiveStep] = useState(0);

        const aiSteps = [
            {
                title: "Context-Aware Orchestration",
                desc: "Our system intelligently manages token windows and context retention, ensuring the AI remembers previous interactions while staying within cost-effective limits.",
                code: `// Context Management Loop
async function optimizeContext(history: Message[]) {
  const tokenCount = await countTokens(history);
  
  if (tokenCount > MAX_CONTEXT) {
    return await vectorDb.summarize(history, {
      retentionStrategy: 'semantic-compression',
      preserveKeys: ['user_intent', 'critical_data']
    });
  }
  
  return history;
}`
            },
            {
                title: "Deterministic Function Calling",
                desc: "We enforce strict schema validation on all AI outputs. The model doesn't just 'talk'; it triggers real APIs with verified, type-safe JSON payloads.",
                code: `// Function Execution Guard
const toolMap = {
  create_invoice: z.object({
    amount: z.number().positive(),
    currency: z.enum(['USD', 'EUR']),
    items: z.array(z.string())
  })
};

const executeAction = async (action: Action) => {
  const schema = toolMap[action.name];
  const payload = schema.parse(action.args); // Throws if invalid
  
  return await db.transaction(async (tx) => {
    return await services[action.name](payload, tx);
  });
}`
            },
            {
                title: "Low-Latency Edge Inference",
                desc: "We deploy on global edge networks, reducing time-to-first-token (TTFT) by up to 40% compared to standard centralized deployments.",
                code: `// Edge Worker Configuration
export default {
  async fetch(request, env) {
    const ai = new AI(env.AI_BINDING);
    
    // Smart routing based on request complexity
    const model = request.headers.get('x-complexity') === 'high' 
      ? 'gpt-4-turbo' 
      : 'llama-3-8b-instant';

    return await ai.run(model, {
      stream: true,
      latencyBudget: 50 // ms
    });
  }
}`
            }
        ];

        const uiuxSteps = [
            {
                title: "Atomic Component Architecture",
                desc: "We build scalable design systems, not just pages. Every button, card, and input is a reusable, self-contained module ensuring consistency at scale.",
                code: `// Button.tsx - Atomic Design
interface ButtonProps extends VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)`
            },
            {
                title: "60fps Interaction Physics",
                desc: "Interactions should feel fluid, not static. We use physics-based animation libraries to ensure every scroll and click responds naturally.",
                code: `// AnimationConfig.ts
export const springPhysics = {
  type: "spring",
  stiffness: 400,
  damping: 30,
  mass: 1
};

<motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={springPhysics}
  whileHover={{ y: -5 }}
>
  <CardContent />
</motion.div>`
            },
            {
                title: "Adaptive Viewport Logic",
                desc: "Beyond simple breakpoints. Our layouts fluidly adapt to any device using modern CSS grid algorithms and container queries.",
                code: `/* Responsive Grid Layout */
.grid-container {
  display: grid;
  /* Auto-fit columns based on minimum width */
  grid-template-columns: repeat(
    auto-fit, 
    minmax(min(100%, 300px), 1fr)
  );
  gap: clamp(1rem, 2vw, 2rem);
}

@container (max-width: 400px) {
  .card-content {
    flex-direction: column;
  }
}`
            }
        ];

        const steps = slug === 'ui-ux-design' ? uiuxSteps : aiSteps;
        const title = slug === 'ui-ux-design' ? "Design x Engineering" : "Engineered for Reliability";
        const subtitle = slug === 'ui-ux-design'
            ? "We bridge the gap between Figma and Production. Pixel-perfect implementations backed by clean, maintainable code."
            : "We don't just wrap ChatGPT. We build robust, production-grade systems designed to handle complex business logic without hallucinating.";

        return (
            <section className={styles.stripeSection}>
                <div className={styles.stripeContent}>
                    <div className={styles.stripeHeader}>
                        <h2 className={styles.stripeTitle}>{title}</h2>
                        <p style={{ fontSize: '1.2rem', color: '#94a3b8' }}>
                            {subtitle}
                        </p>
                    </div>

                    <div className={styles.stripeGrid}>
                        {/* Left: Features */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {steps.map((s, i) => (
                                <div
                                    key={i}
                                    className={`${styles.techFeature} ${activeStep === i ? styles.active : ''}`}
                                    onClick={() => setActiveStep(i)}
                                >
                                    <div className={styles.techLine}>
                                        <div style={{
                                            position: 'absolute',
                                            top: 0,
                                            left: -1,
                                            width: 3,
                                            height: activeStep === i ? '100%' : '0%',
                                            background: '#0ea5e9',
                                            transition: 'height 0.3s'
                                        }}></div>
                                    </div>
                                    <div className={styles.techContent}>
                                        <h3 style={{ color: activeStep === i ? '#38bdf8' : '#e2e8f0' }}>{s.title}</h3>
                                        <p>{s.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Right: Code */}
                        <div className={styles.codeTerminal}>
                            <div className={styles.terminalHeader}>
                                <div className={styles.terminalDot}></div>
                                <div className={styles.terminalDot}></div>
                                <div className={styles.terminalDot}></div>
                                <span style={{ marginLeft: 'auto', fontSize: '0.8rem', color: '#64748b' }}>
                                    {slug === 'ui-ux-design' ? 'component.tsx' : 'server.ts'}
                                </span>
                            </div>
                            <div className={styles.terminalWindow}>
                                {steps[activeStep].code.split('\n').map((line, i) => (
                                    <span key={i} className={styles.codeLine}>
                                        <span style={{ color: '#475569', marginRight: 15, userSelect: 'none' }}>{i + 1}</span>
                                        {line.split(/(\/\/.*$|\/\*.*\*\/)/).map((part, j) => {
                                            if (part.startsWith('//') || part.startsWith('/*')) return <span key={j} className={styles['c-com']}>{part}</span>;
                                            return <span key={j}>{part}</span>;
                                        })}
                                    </span>
                                ))}
                                <span className={styles.cursor}></span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        );
    };

    return (
        <div className={styles.page}>
            <ProjectWizard isOpen={isWizardOpen} onClose={() => setIsWizardOpen(false)} />

            <div className={styles.container}>
                {/* Header */}
                <section className={styles.hero}>
                    <h1 className={styles.title}>{service.title}</h1>
                    <p className={styles.subtitle}>{service.subtitle}</p>
                    <p className={styles.description}>{service.description}</p>

                    <div className={styles.visualContainer}>
                        {service.visualType === 'code' && <CodeMockup />}
                        {service.visualType === 'dashboard' && <DashboardMockup />}
                        {service.visualType === 'flow' && <NeuralNexus />} {/* Replaced Flow with Neural */}
                        {service.visualType === 'mobile' && <FloatingInterface />} {/* Replaced Mobile with Floating Interface */}
                    </div>
                </section>

                {/* Features */}
                <section className={styles.features}>
                    {service.features.map((feat, i) => (
                        <div key={i} className={styles.featureCard}>
                            <CheckCircle size={24} color="#0ea5e9" style={{ marginBottom: '1rem' }} />
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{feat}</h3>
                            <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Enterprise-grade implementation ensuring reliability.</p>
                        </div>
                    ))}
                </section>

                {/* Conditional Stripe Section for AI */}
                {(slug === 'ai-automation' || slug === 'ui-ux-design') && <StripeTechSection />}

                {/* Workflow */}
                <section className={styles.workflow}>
                    <h2 style={{ fontSize: '2rem', textAlign: 'center', marginBottom: '2rem' }}>How We Execute</h2>
                    <div className={styles.steps}>
                        {service.workflow.map((step, i) => (
                            <div key={i}>
                                <div style={{ fontSize: '3rem', opacity: 0.2, fontWeight: 900 }}>0{i + 1}</div>
                                <h3 className={styles.stepTitle}>{step.title}</h3>
                                <p style={{ color: '#94a3b8' }}>{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CTA */}
                <section className={styles.ctaSection}>
                    <h2 style={{ marginBottom: '2rem', fontSize: '2rem', fontWeight: 800 }}>Ready to build?</h2>
                    <button
                        onClick={() => setIsWizardOpen(true)}
                        style={{
                            background: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
                            color: 'white',
                            padding: '1rem 3rem',
                            fontSize: '1.2rem',
                            fontWeight: 600,
                            border: 'none',
                            borderRadius: '50px',
                            cursor: 'pointer',
                            boxShadow: '0 10px 30px rgba(14, 165, 233, 0.3)'
                        }}
                    >
                        Start Project with {service.title}
                    </button>
                    <br />
                    <Link to="/" className={styles.backLink}>Or explore other services</Link>
                </section>
            </div>

            <Footer />
        </div>
    );
}
