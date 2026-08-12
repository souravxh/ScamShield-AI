import React from "react";
import "./RiskDashboard.css";

export default function RiskDashboard({ result }) {

    if (!result) {
        return null;
    }

    // ==========================================
    // SUPPORT DIFFERENT API FIELD NAMES
    // ==========================================

    const riskScore = Number(
        result.riskScore ??
        result.risk_score ??
        result.score ??
        0
    );

    const riskLevel =
        result.riskLevel ??
        result.risk_level ??
        result.risk ??
        "UNKNOWN";

    const scamType =
        result.scamType ??
        result.scam_type ??
        result.type ??
        "Unknown";

    const confidence = Number(
        result.confidence ??
        result.aiConfidence ??
        result.ai_confidence ??
        0
    );

    const message =
        result.message ??
        result.analyzedMessage ??
        result.text ??
        "";

    const urlRisk =
        result.urlRisk ??
        result.url_risk ??
        result.urlStatus ??
        result.url_status ??
        "Not detected";

    const reasons =
        result.reasons ??
        result.reason ??
        result.explanations ??
        result.explanation ??
        [];


    // ==========================================
    // NORMALIZE REASONS
    // ==========================================

    let reasonList = [];

    if (Array.isArray(reasons)) {

        reasonList = reasons;

    } else if (typeof reasons === "string") {

        reasonList = reasons
            .split("\n")
            .map(item => item.trim())
            .filter(Boolean);

    }

    if (reasonList.length === 0) {

        reasonList = [
            "AI analyzed the message for suspicious patterns.",
            "The message was evaluated for scam indicators.",
            "Risk was calculated using the available AI analysis."
        ];

    }


    // ==========================================
    // RISK CLASS
    // ==========================================

    const normalizedRisk =
        String(riskLevel)
            .toLowerCase()
            .replace(/\s+/g, "_");


    function getRiskClass() {

        if (
            normalizedRisk.includes("critical")
        ) {
            return "critical";
        }

        if (
            normalizedRisk.includes("high")
        ) {
            return "high";
        }

        if (
            normalizedRisk.includes("medium") ||
            normalizedRisk.includes("suspicious") ||
            normalizedRisk.includes("moderate")
        ) {
            return "medium";
        }

        if (
            normalizedRisk.includes("low") ||
            normalizedRisk.includes("safe")
        ) {
            return "low";
        }

        if (riskScore >= 80) {
            return "critical";
        }

        if (riskScore >= 60) {
            return "high";
        }

        if (riskScore >= 35) {
            return "medium";
        }

        return "low";
    }


    const riskClass = getRiskClass();


    // ==========================================
    // RISK LABEL
    // ==========================================

    function getRiskLabel() {

        if (riskClass === "critical") {
            return "CRITICAL RISK";
        }

        if (riskClass === "high") {
            return "HIGH RISK";
        }

        if (riskClass === "medium") {
            return "SUSPICIOUS";
        }

        return "LOW RISK";
    }


    // ==========================================
    // RISK ICON
    // ==========================================

    function getRiskIcon() {

        if (riskClass === "critical") {
            return "☠";
        }

        if (riskClass === "high") {
            return "⚠";
        }

        if (riskClass === "medium") {
            return "!";
        }

        return "✓";
    }


    return (

        <div className="risk-dashboard">


            {/* ==================================
                TOP RISK AREA
            ================================== */}

            <div className="risk-main-card">


                <div className="risk-score-section">


                    <div
                        className={
                            `risk-circle ${riskClass}`
                        }
                    >

                        <div className="risk-circle-inner">

                            <strong>
                                {riskScore}
                            </strong>

                            <span>
                                / 100
                            </span>

                        </div>

                    </div>


                    <div className="risk-summary">

                        <div
                            className={
                                `risk-icon ${riskClass}`
                            }
                        >
                            {getRiskIcon()}
                        </div>


                        <div>

                            <span className="risk-small-label">
                                AI THREAT LEVEL
                            </span>

                            <h2>
                                {getRiskLabel()}
                            </h2>

                            <p>
                                ScamShield AI has
                                completed its analysis.
                            </p>

                        </div>

                    </div>

                </div>


                {/* ==================================
                    QUICK STATS
                ================================== */}

                <div className="risk-quick-stats">


                    <div className="risk-stat">

                        <span>
                            SCAM TYPE
                        </span>

                        <strong>
                            {scamType}
                        </strong>

                    </div>


                    <div className="risk-stat">

                        <span>
                            AI CONFIDENCE
                        </span>

                        <strong>
                            {confidence}%
                        </strong>

                    </div>


                    <div className="risk-stat">

                        <span>
                            RISK SCORE
                        </span>

                        <strong>
                            {riskScore}/100
                        </strong>

                    </div>

                </div>

            </div>


            {/* ==================================
                AI CONFIDENCE
            ================================== */}

            <div className="analysis-card">


                <div className="analysis-card-header">

                    <div>

                        <span className="analysis-label">
                            AI ANALYSIS
                        </span>

                        <h3>
                            Detection Confidence
                        </h3>

                    </div>

                    <strong className="confidence-value">
                        {confidence}%
                    </strong>

                </div>


                <div className="progress-track">

                    <div
                        className="progress-fill"
                        style={{
                            width:
                                `${Math.min(
                                    Math.max(
                                        confidence,
                                        0
                                    ),
                                    100
                                )}%`
                        }}
                    />

                </div>


                <p className="analysis-description">

                    ScamShield AI confidence in
                    this threat assessment.

                </p>

            </div>


            {/* ==================================
                URL SECURITY
            ================================== */}

            <div className="analysis-card url-card">


                <div className="url-header">

                    <div className="url-icon">
                        🔗
                    </div>

                    <div>

                        <span className="analysis-label">
                            URL SECURITY
                        </span>

                        <h3>
                            Link Analysis
                        </h3>

                    </div>

                </div>


                <div className="url-status">

                    <span className="url-status-dot"></span>

                    <strong>
                        {String(urlRisk)}
                    </strong>

                </div>

            </div>


            {/* ==================================
                DETECTION REASONS
            ================================== */}

            <div className="analysis-card">


                <div className="analysis-card-header">

                    <div>

                        <span className="analysis-label">
                            AI EXPLANATION
                        </span>

                        <h3>
                            Why was this flagged?
                        </h3>

                    </div>

                    <div className="brain-badge">
                        🧠 AI
                    </div>

                </div>


                <div className="reason-list">

                    {reasonList.map(
                        (reason, index) => (

                            <div
                                className="reason-item"
                                key={index}
                            >

                                <div className="reason-check">
                                    ✓
                                </div>

                                <span>
                                    {String(reason)}
                                </span>

                            </div>

                        )
                    )}

                </div>

            </div>


            {/* ==================================
                MESSAGE PREVIEW
            ================================== */}

            {message && (

                <div className="analysis-card">


                    <div className="analysis-card-header">

                        <div>

                            <span className="analysis-label">
                                ANALYZED CONTENT
                            </span>

                            <h3>
                                Message Preview
                            </h3>

                        </div>

                        <span className="message-secured">
                            PROCESSED
                        </span>

                    </div>


                    <div className="message-preview">

                        {message}

                    </div>

                </div>

            )}


            {/* ==================================
                CREATOR
            ================================== */}

            <div className="risk-creator">

                <span>
                    ANALYSIS POWERED BY
                </span>

                <strong>
                    🛡️ SCAMSHIELD AI
                </strong>

                <small>
                    Designed & Developed by
                    <b>SOURAV JHA</b>
                </small>

            </div>

        </div>

    );
}