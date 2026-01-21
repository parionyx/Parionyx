import { useState } from "react";
import styles from "./ROICalculator.module.css";
import { DollarSign, Clock, TrendingUp } from "lucide-react";

export default function ROICalculator() {
    const [hoursPerWeek, setHoursPerWeek] = useState(20);
    const [hourlyRate, setHourlyRate] = useState(50);
    const [employees, setEmployees] = useState(1);

    // Math: Hours * Rate * 52 Weeks * Employees
    const annualSavings = hoursPerWeek * hourlyRate * 52 * employees;
    const timeSaved = hoursPerWeek * 52 * employees;

    return (
        <div className={styles.roiCard}>
            <div className={styles.roiHeader}>
                <div className={styles.roiIconBg}>
                    <TrendingUp className={styles.roiIconMain} />
                </div>
                <div>
                    <h3 className={styles.roiTitle}>AI ROI Calculator</h3>
                    <p className={styles.roiSubtitle}>See how much you could save with automation</p>
                </div>
            </div>

            <div className={styles.roiBody}>
                <div className={styles.roiInputs}>
                    {/* Slider 1: Hours */}
                    <div className={styles.inputGroup}>
                        <label>
                            <span className={styles.labelIcon}><Clock size={16} /></span>
                            Hours spent on manual tasks / week
                        </label>
                        <div className={styles.sliderContainer}>
                            <input
                                type="range"
                                min="1"
                                max="100"
                                value={hoursPerWeek}
                                onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                                className={styles.slider}
                            />
                            <span className={styles.valueDisplay}>{hoursPerWeek} hrs</span>
                        </div>
                    </div>

                    {/* Slider 2: Rate */}
                    <div className={styles.inputGroup}>
                        <label>
                            <span className={styles.labelIcon}><DollarSign size={16} /></span>
                            Average Hourly Cost ($)
                        </label>
                        <div className={styles.sliderContainer}>
                            <input
                                type="range"
                                min="10"
                                max="500"
                                step="5"
                                value={hourlyRate}
                                onChange={(e) => setHourlyRate(Number(e.target.value))}
                                className={styles.slider}
                            />
                            <span className={styles.valueDisplay}>${hourlyRate}/hr</span>
                        </div>
                    </div>

                    {/* Slider 3: Employees */}
                    <div className={styles.inputGroup}>
                        <label>Number of Employees doing this</label>
                        <div className={styles.sliderContainer}>
                            <input
                                type="range"
                                min="1"
                                max="50"
                                value={employees}
                                onChange={(e) => setEmployees(Number(e.target.value))}
                                className={styles.slider}
                            />
                            <span className={styles.valueDisplay}>{employees}</span>
                        </div>
                    </div>
                </div>

                <div className={styles.roiResult}>
                    <div className={styles.resultLabel}>Estimated Annual Savings</div>
                    <div className={styles.resultValue}>
                        ${annualSavings.toLocaleString()}
                    </div>
                    <div className={styles.resultSub}>
                        + {timeSaved.toLocaleString()} hours reclaimed for strategy
                    </div>
                </div>
            </div>
        </div>
    );
}
