import React, { useState } from "react";
import axios from "axios";
import RiskDashboard from "../components/RiskDashboard";
import "./Scanner.css";

export default function Scanner() {

    const [message, setMessage] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const examples = [
        "Your bank account will be blocked. Verify your KYC immediately.",
        "Congratulations! You have won ₹50,000. Click this link to claim your prize.",
        "Your package is waiting. Pay ₹25 delivery fee to receive it.",
    ];


    async function analyzeMessage() {

        if (!message.trim()) {

            setError(
                "Please enter a message to analyze."
            );

            return;
        }

        setLoading(true);
        setError("");
        setResult(null);

        try {

            const response = await axios.post(
                "http://localhost:8080/api/scam/analyze",
                {
                    message: message
                }
            );

            setResult(response.data);

        } catch (err) {

            console.error(err);

            setError(
                "Unable to analyze the message. Make sure the backend and AI service are running."
            );

        } finally {

            setLoading(false);

        }
    }


    function clearScan() {

        setMessage("");
        setResult(null);
        setError("");

    }


    function useExample(example) {

        setMessage(example);
        setResult(null);
        setError("");

    }


    return (

        <main className="scanner-page">

            <div className="scanner-container">


                {/* =====================================
                    HERO
                ====================================== */}

                <section className="scanner-hero">

                    <div className="scanner-hero-content">

                        <div className="scanner-shield">
                            🛡️
                        </div>

                        <div>

                            <div className="scanner-eyebrow">
                                AI-POWERED THREAT DETECTION
                            </div>

                            <h1>
                                Detect scams before
                                <span> they detect you.</span>
                            </h1>

                            <p>
                                Analyze suspicious messages,
                                scam patterns and potentially
                                dangerous links using
                                ScamShield AI.
                            </p>

                        </div>

                    </div>


                    <div className="scanner-creator">

                        <span>
                            BUILT BY
                        </span>

                        <strong>
                            ⚡ SOURAV JHA
                        </strong>

                    </div>

                </section>


                {/* =====================================
                    SCANNER CARD
                ====================================== */}

                <section className="scanner-card">


                    <div className="scanner-card-header">

                        <div>

                            <span className="section-label">
                                MESSAGE ANALYZER
                            </span>

                            <h2>
                                What looks suspicious?
                            </h2>

                        </div>

                        <div className="secure-badge">
                            🔒 AI SECURED
                        </div>

                    </div>


                    {/* TEXTAREA */}

                    <div className="textarea-wrapper">

                        <textarea
                            value={message}
                            onChange={(e) =>
                                setMessage(e.target.value)
                            }
                            placeholder="Paste a suspicious SMS, email, WhatsApp message or social media message here..."
                            rows={8}
                            maxLength={5000}
                        />

                        <div className="character-count">

                            {message.length}
                            /5000

                        </div>

                    </div>


                    {/* EXAMPLES */}

                    <div className="examples-section">

                        <span>
                            TRY AN EXAMPLE
                        </span>

                        <div className="example-buttons">

                            {examples.map(
                                (example, index) => (

                                    <button
                                        key={index}
                                        onClick={() =>
                                            useExample(example)
                                        }
                                    >
                                        Example {index + 1}
                                    </button>

                                )
                            )}

                        </div>

                    </div>


                    {/* ACTIONS */}

                    <div className="scanner-actions">


                        <button
                            className="analyze-button"
                            onClick={analyzeMessage}
                            disabled={loading}
                        >

                            {loading ? (

                                <>
                                    <span className="button-loader"></span>

                                    AI Analyzing...
                                </>

                            ) : (

                                <>
                                    🧠 Analyze With AI
                                </>

                            )}

                        </button>


                        <button
                            className="clear-button"
                            onClick={clearScan}
                        >
                            Clear
                        </button>

                    </div>


                    {/* ERROR */}

                    {error && (

                        <div className="scanner-error">

                            <span>
                                ⚠️
                            </span>

                            {error}

                        </div>

                    )}


                    {/* AI PROCESS */}

                    {loading && (

                        <div className="ai-processing">

                            <div className="processing-icon">
                                🧠
                            </div>

                            <div>

                                <strong>
                                    ScamShield AI is analyzing...
                                </strong>

                                <p>
                                    Checking message patterns,
                                    suspicious language and
                                    potential threats.
                                </p>

                            </div>

                        </div>

                    )}

                </section>


                {/* =====================================
                    RESULT
                ====================================== */}

                {result && (

                    <section className="result-section">

                        <div className="result-header">

                            <div>

                                <span className="section-label">
                                    AI ANALYSIS COMPLETE
                                </span>

                                <h2>
                                    Threat Assessment
                                </h2>

                            </div>

                            <div className="result-status">
                                ✓ ANALYZED
                            </div>

                        </div>


                        <RiskDashboard
                            result={result}
                        />

                    </section>

                )}


                {/* =====================================
                    SECURITY INFO
                ====================================== */}

                <section className="scanner-info-grid">


                    <div className="info-card">

                        <div className="info-icon">
                            🧠
                        </div>

                        <div>

                            <strong>
                                AI Pattern Detection
                            </strong>

                            <p>
                                Identifies suspicious
                                language and scam patterns.
                            </p>

                        </div>

                    </div>


                    <div className="info-card">

                        <div className="info-icon">
                            🔗
                        </div>

                        <div>

                            <strong>
                                URL Protection
                            </strong>

                            <p>
                                Detects potentially dangerous
                                links in messages.
                            </p>

                        </div>

                    </div>


                    <div className="info-card">

                        <div className="info-icon">
                            🔐
                        </div>

                        <div>

                            <strong>
                                Security First
                            </strong>

                            <p>
                                Analyze suspicious content
                                before interacting with it.
                            </p>

                        </div>

                    </div>

                </section>


                <footer className="scanner-footer">

                    ScamShield AI

                    <span>•</span>

                    Designed & Developed by

                    <strong>
                        SOURAV JHA
                    </strong>

                </footer>

            </div>

        </main>

    );
}