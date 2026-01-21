import { useState } from "react";
import styles from "./ProjectWizard.module.css";
import { X, ArrowRight, Check, Sparkles, Code, Bot, Zap, Rocket, Calendar } from "lucide-react";

interface ProjectWizardProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ProjectWizard({ isOpen, onClose }: ProjectWizardProps) {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        objective: "",
        timeline: "",
        type: "",
        budget: "",
        details: "",
        email: "",
    });

    if (!isOpen) return null;

    const handleNext = () => setStep(step + 1);
    const handleBack = () => setStep(step - 1);

    const updateData = (field: string, value: string) => {
        setFormData({ ...formData, [field]: value });
        handleNext();
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would submit the data to a backend or email service
        console.log(formData);
        alert("Project request sent! We will contact you shortly.");
        onClose();
        setStep(1);
    };

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
                    <X size={24} />
                </button>

                <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: `${(step / 5) * 100}%` }}></div>
                </div>

                <div className={styles.content}>
                    {/* Step 1: Objective */}
                    {step === 1 && (
                        <div className={styles.stepContainer}>
                            <h2 className={styles.qTitle}>What's your primary goal?</h2>
                            <div className={styles.listOptions}>
                                {[
                                    "Launch a new product",
                                    "Automate existing processes",
                                    "Scale current infrastructure",
                                    "Modernize legacy software"
                                ].map((opt) => (
                                    <button key={opt} className={styles.listBtn} onClick={() => updateData("objective", opt)}>
                                        {opt} <ArrowRight size={16} />
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Step 2: Timeline */}
                    {step === 2 && (
                        <div className={styles.stepContainer}>
                            <h2 className={styles.qTitle}>When do you need this?</h2>
                            <div className={styles.cardGrid}>
                                <button className={styles.optionCard} onClick={() => updateData("timeline", "ASAP")}>
                                    <Rocket className={styles.cardIcon} />
                                    <span>ASAP</span>
                                </button>
                                <button className={styles.optionCard} onClick={() => updateData("timeline", "1-2 Months")}>
                                    <Calendar className={styles.cardIcon} />
                                    <span>1-2 Months</span>
                                </button>
                                <button className={styles.optionCard} onClick={() => updateData("timeline", "Flexible")}>
                                    <Sparkles className={styles.cardIcon} />
                                    <span>Flexible</span>
                                </button>
                            </div>
                            <button className={styles.backBtn} onClick={handleBack}>Back</button>
                        </div>
                    )}

                    {/* Step 3: Type */}
                    {step === 3 && (
                        <div className={styles.stepContainer}>
                            <h2 className={styles.qTitle}>What are you building?</h2>
                            <div className={styles.cardGrid}>
                                <button className={styles.optionCard} onClick={() => updateData("type", "Automation")}>
                                    <Zap className={styles.cardIcon} />
                                    <span>Automation</span>
                                </button>
                                <button className={styles.optionCard} onClick={() => updateData("type", "AI System")}>
                                    <Bot className={styles.cardIcon} />
                                    <span>AI System</span>
                                </button>
                                <button className={styles.optionCard} onClick={() => updateData("type", "Web/App")}>
                                    <Code className={styles.cardIcon} />
                                    <span>Web/App</span>
                                </button>
                                <button className={styles.optionCard} onClick={() => updateData("type", "Other")}>
                                    <Sparkles className={styles.cardIcon} />
                                    <span>Custom</span>
                                </button>
                            </div>
                            <button className={styles.backBtn} onClick={handleBack}>Back</button>
                        </div>
                    )}

                    {/* Step 4: Budget */}
                    {step === 4 && (
                        <div className={styles.stepContainer}>
                            <h2 className={styles.qTitle}>Estimated Budget?</h2>
                            <div className={styles.listOptions}>
                                {["$1k - $5k", "$5k - $10k", "$10k - $25k", "$25k+"].map((b) => (
                                    <button key={b} className={styles.listBtn} onClick={() => updateData("budget", b)}>
                                        {b} <ArrowRight size={16} />
                                    </button>
                                ))}
                            </div>
                            <button className={styles.backBtn} onClick={handleBack}>Back</button>
                        </div>
                    )}

                    {/* Step 5: Final Details */}
                    {step === 5 && (
                        <form onSubmit={handleSubmit} className={styles.stepContainer}>
                            <h2 className={styles.qTitle}>Final Details</h2>
                            <p className={styles.subText}>Almost done! Where should we send the proposal?</p>

                            <div className={styles.inputGroup}>
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    required
                                    placeholder="john@company.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className={styles.textInput}
                                    autoFocus
                                />
                            </div>

                            <div className={styles.inputGroup}>
                                <label>Project Details (Optional)</label>
                                <textarea
                                    placeholder="Any specific requirements?"
                                    value={formData.details}
                                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                                    className={styles.textArea}
                                />
                            </div>

                            <div className={styles.formActions}>
                                <button type="button" className={styles.backBtn} onClick={handleBack}>Back</button>
                                <button type="submit" className={styles.submitBtn}>
                                    Send Request <Check size={18} />
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
