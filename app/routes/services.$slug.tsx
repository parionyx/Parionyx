import { useParams, Link } from "react-router";
import { useState } from "react";
import styles from "./services.module.css";
import { serviceDetails } from "../data/content";
import ProjectWizard from "../components/ProjectWizard";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function ServicePage() {
    const { slug } = useParams();
    const [isWizardOpen, setIsWizardOpen] = useState(false);

    const service = serviceDetails[slug as keyof typeof serviceDetails];

    if (!service) {
        return (
            <div className={styles.container} style={{ textAlign: "center", padding: "10rem 0" }}>
                <h1>Service Not Found</h1>
                <Link to="/" className={styles.backLink}>← Back Home</Link>
            </div>
        );
    }

    // Visual Mockup Components
    const CodeMockup = () => (
        <div className={`${styles.mockup} ${styles.codeMockup}`}>
            <span className={styles.codeLine}><span className={styles.keyword}>import</span> {`{ performance }`} <span className={styles.keyword}>from</span> <span className={styles.string}>"@parionyx/core"</span>;</span>
            <span className={styles.codeLine}><span className={styles.keyword}>async function</span> <span className={styles.func}>scaleSystem</span>() {`{`}</span>
            <span className={styles.codeLine}>  <span className={styles.keyword}>const</span> load = <span className={styles.keyword}>await</span> performance.check();</span>
            <span className={styles.codeLine}>  <span className={styles.keyword}>if</span> (load &gt; 90) <span className={styles.keyword}>return</span> <span className={styles.string}>"Auto-scaling..."</span>;</span>
            <span className={styles.codeLine}>{`}`}</span>
        </div>
    );

    const DashboardMockup = () => (
        <div className={`${styles.mockup} ${styles.dashboardMockup}`}>
            <div className={styles.dashSidebar}>
                <div style={{ width: 30, height: 30, background: '#0ea5e9', borderRadius: 8, marginBottom: 20 }}></div>
                <div style={{ height: 10, background: '#e2e8f0', marginBottom: 10 }}></div>
                <div style={{ height: 10, background: '#e2e8f0', marginBottom: 10 }}></div>
            </div>
            <div className={styles.dashContent}>
                <div className={styles.dashCard}>
                    <h4>Active Users</h4>
                    <div className={`${styles.bar} ${styles.long}`}></div>
                </div>
                <div className={styles.dashCard}>
                    <h4>Revenue</h4>
                    <div className={styles.bar}></div>
                </div>
                <div className={styles.dashCard} style={{ gridColumn: '1/-1' }}>
                    <h4>Performance Over Time</h4>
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

    const FlowMockup = () => (
        <div className={`${styles.mockup} ${styles.flowMockup}`}>
            <div className={styles.node}>Input</div>
            <div className={styles.node} style={{ background: '#0ea5e9', color: 'white' }}>AI Agent</div>
            <div className={styles.node}>Results</div>
        </div>
    );

    const MobileMockup = () => (
        <div className={`${styles.mockup} ${styles.mobileMockup}`}>
            <div className={styles.mobileHeader}></div>
            <div className={styles.card}></div>
            <div className={styles.card}></div>
            <div className={styles.card}></div>
            <div style={{ position: 'absolute', bottom: 20, right: 20, width: 50, height: 50, borderRadius: '50%', background: '#0ea5e9' }}></div>
        </div>
    );

    return (
        <div className={styles.page}>
            <ProjectWizard isOpen={isWizardOpen} onClose={() => setIsWizardOpen(false)} />

            {/* Navigation Stand-in (Since layout matches home somewhat) */}
            <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, padding: 20, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)', zIndex: 100, borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ fontWeight: 800, textDecoration: 'none', color: '#0f172a' }}>PARIONYX.</Link>
                <Link to="/" style={{ textDecoration: 'none', color: '#64748b' }}>Back to Home</Link>
            </nav>

            <div className={styles.container}>
                {/* Header */}
                <section className={styles.hero}>
                    <h1 className={styles.title}>{service.title}</h1>
                    <p className={styles.subtitle}>{service.subtitle}</p>
                    <p className={styles.description}>{service.description}</p>

                    <div className={styles.visualContainer}>
                        {service.visualType === 'code' && <CodeMockup />}
                        {service.visualType === 'dashboard' && <DashboardMockup />}
                        {service.visualType === 'flow' && <FlowMockup />}
                        {service.visualType === 'mobile' && <MobileMockup />}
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
        </div>
    );
}
