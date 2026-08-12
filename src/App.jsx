import React, { useEffect, useState } from "react";
import axios from "axios";
import Scanner from "./pages/Scanner";
import "./App.css";

const API = "http://localhost:8080/api/scam";

function App() {

    const [activePage, setActivePage] = useState("scanner");

    const [history, setHistory] = useState([]);

    const [historyLoading, setHistoryLoading] = useState(false);

    const [historyError, setHistoryError] = useState("");


    // ==========================================
    // LOAD SCAN HISTORY
    // ==========================================

    async function loadHistory() {

        setHistoryLoading(true);
        setHistoryError("");

        try {

            const response = await axios.get(
                `${API}/recent`
            );

            console.log(
                "History response:",
                response.data
            );


            if (Array.isArray(response.data)) {

                setHistory(response.data);

            } else if (
                response.data &&
                Array.isArray(response.data.data)
            ) {

                setHistory(
                    response.data.data
                );

            } else {

                setHistory([]);

            }

        } catch (error) {

            console.error(
                "History Error:",
                error
            );

            setHistoryError(
                "Unable to load scan history."
            );

        } finally {

            setHistoryLoading(false);

        }
    }


    // ==========================================
    // LOAD HISTORY WHEN PAGE OPENS
    // ==========================================

    useEffect(() => {

        if (activePage === "history") {

            loadHistory();

        }

    }, [activePage]);


    // ==========================================
    // PAGE RENDER
    // ==========================================

    function renderPage() {


        // ======================================
        // SCANNER
        // ======================================

        if (activePage === "scanner") {

            return <Scanner />;

        }


        // ======================================
        // HISTORY
        // ======================================

        if (activePage === "history") {

            return (

                <main className="app-page">

                    <section className="content-container">

                        <div className="page-heading">

                            <div>

                                <span className="eyebrow">
                                    SECURITY ACTIVITY
                                </span>

                                <h1>
                                    Scan History
                                </h1>

                                <p>
                                    Review your recent
                                    ScamShield AI threat
                                    detection activity.
                                </p>

                            </div>


                            <button
                                className="secondary-button"
                                onClick={loadHistory}
                            >
                                ↻ Refresh
                            </button>

                        </div>


                        {/* LOADING */}

                        {historyLoading && (

                            <div className="glass-card empty-state">

                                <div className="loader"></div>

                                <p>
                                    Loading your security
                                    history...
                                </p>

                            </div>

                        )}


                        {/* ERROR */}

                        {historyError && (

                            <div className="error-card">

                                ⚠️ {historyError}

                            </div>

                        )}


                        {/* EMPTY */}

                        {!historyLoading &&
                            !historyError &&
                            history.length === 0 && (

                                <div className="glass-card empty-state">

                                    <div className="empty-icon">
                                        ◌
                                    </div>

                                    <h2>
                                        No scans yet
                                    </h2>

                                    <p>
                                        Analyze your first
                                        suspicious message
                                        to build your history.
                                    </p>

                                    <button
                                        className="primary-button"
                                        onClick={() =>
                                            setActivePage(
                                                "scanner"
                                            )
                                        }
                                    >
                                        Start Scanning →
                                    </button>

                                </div>

                            )
                        }


                        {/* HISTORY */}

                        {!historyLoading &&
                            history.length > 0 && (

                                <div className="history-grid">

                                    {history.map(
                                        (item, index) => (

                                            <HistoryCard
                                                key={
                                                    item.id ||
                                                    item.scanId ||
                                                    index
                                                }
                                                item={item}
                                            />

                                        )
                                    )}

                                </div>

                            )}

                    </section>

                </main>

            );

        }


        // ======================================
        // DASHBOARD
        // ======================================

        if (activePage === "dashboard") {

            return (

                <main className="app-page">

                    <section className="content-container">

                        <div className="page-heading">

                            <div>

                                <span className="eyebrow">
                                    SCAMSHIELD AI
                                </span>

                                <h1>
                                    Security Dashboard
                                </h1>

                                <p>
                                    Your personal AI-powered
                                    scam protection overview.
                                </p>

                            </div>

                        </div>


                        {/* STAT CARDS */}

                        <div className="dashboard-grid">


                            <div className="dashboard-card">

                                <div className="dashboard-icon purple">
                                    ◉
                                </div>

                                <span>
                                    Recent Scans
                                </span>

                                <strong>
                                    {history.length}
                                </strong>

                                <small>
                                    Messages analyzed
                                </small>

                            </div>


                            <div className="dashboard-card">

                                <div className="dashboard-icon green">
                                    ✓
                                </div>

                                <span>
                                    AI Protection
                                </span>

                                <strong>
                                    Active
                                </strong>

                                <small>
                                    ScamShield AI online
                                </small>

                            </div>


                            <div className="dashboard-card">

                                <div className="dashboard-icon blue">
                                    ⛨
                                </div>

                                <span>
                                    URL Protection
                                </span>

                                <strong>
                                    Active
                                </strong>

                                <small>
                                    Suspicious links analyzed
                                </small>

                            </div>

                        </div>


                        {/* HERO */}

                        <div className="dashboard-hero glass-card">

                            <div>

                                <span className="eyebrow">
                                    AI SECURITY
                                </span>


                                <h2>
                                    Stay one step ahead
                                    of scammers.
                                </h2>


                                <p>
                                    ScamShield uses AI-powered
                                    analysis to identify
                                    suspicious messages,
                                    scam patterns and
                                    potentially dangerous
                                    URLs.
                                </p>


                                <button
                                    className="primary-button"
                                    onClick={() =>
                                        setActivePage(
                                            "scanner"
                                        )
                                    }
                                >
                                    Analyze a Message →
                                </button>


                                {/* CREATOR */}

                                <div className="creator-badge">

                                    <span>
                                        CREATED BY
                                    </span>

                                    <strong>
                                        Sourav Jha
                                    </strong>

                                </div>

                            </div>


                            <div className="hero-shield">
                                🛡️
                            </div>

                        </div>


                        {/* CREATOR FOOTER */}

                        <div className="creator-footer">

                            ScamShield AI ·
                            Built with AI & Java

                            <br />

                            <strong>
                                © 2026 Sourav Jha
                            </strong>

                        </div>

                    </section>

                </main>

            );

        }


        return <Scanner />;

    }


    // ==========================================
    // MAIN APPLICATION
    // ==========================================

    return (

        <div className="app-shell">


            {/* ==================================
                NAVBAR
            ================================== */}

            <nav className="navbar">


                {/* BRAND */}

                <div
                    className="brand"
                    onClick={() =>
                        setActivePage("scanner")
                    }
                >

                    <div className="brand-icon">
                        🛡️
                    </div>


                    <div>

                        <strong>
                            ScamShield AI
                        </strong>

                        <span>
                            BY SOURAV JHA
                        </span>

                    </div>

                </div>


                {/* NAVIGATION */}

                <div className="nav-links">


                    <button
                        className={
                            activePage === "dashboard"
                                ? "nav-link active"
                                : "nav-link"
                        }
                        onClick={() =>
                            setActivePage(
                                "dashboard"
                            )
                        }
                    >
                        Dashboard
                    </button>


                    <button
                        className={
                            activePage === "scanner"
                                ? "nav-link active"
                                : "nav-link"
                        }
                        onClick={() =>
                            setActivePage(
                                "scanner"
                            )
                        }
                    >
                        Scanner
                    </button>


                    <button
                        className={
                            activePage === "history"
                                ? "nav-link active"
                                : "nav-link"
                        }
                        onClick={() =>
                            setActivePage(
                                "history"
                            )
                        }
                    >
                        History
                    </button>

                </div>


                {/* AI STATUS */}

                <div className="status-pill">

                    <span></span>

                    AI Online

                </div>

            </nav>


            {/* PAGE */}

            {renderPage()}

        </div>

    );

}


// ==============================================
// HISTORY CARD
// ==============================================

function HistoryCard({ item }) {


    const riskLevel =
        item.riskLevel ||
        item.risk_level ||
        "UNKNOWN";


    const riskScore =
        item.riskScore ??
        item.risk_score ??
        0;


    const scamType =
        item.scamType ||
        item.scam_type ||
        "Unknown";


    const message =
        item.message ||
        item.text ||
        "No message available";


    const confidence =
        item.confidence ??
        0;


    const date =
        item.createdAt ||
        item.created_at ||
        item.date ||
        item.timestamp ||
        "";


    const riskClass =
        String(
            riskLevel
        ).toLowerCase();


    return (

        <div className="history-card">


            <div className="history-card-top">


                <div className="history-type">


                    <div className="history-icon">
                        ⚠
                    </div>


                    <div>

                        <strong>
                            {scamType}
                        </strong>


                        <small>

                            {date
                                ? String(date)
                                : "Recent scan"
                            }

                        </small>

                    </div>

                </div>


                <span
                    className={
                        `risk-badge ${riskClass}`
                    }
                >
                    {riskLevel}
                </span>

            </div>


            <p className="history-message">
                {message}
            </p>


            <div className="history-bottom">


                <div>

                    <small>
                        Risk Score
                    </small>

                    <strong>
                        {riskScore}/100
                    </strong>

                </div>


                <div>

                    <small>
                        AI Confidence
                    </small>

                    <strong>
                        {confidence}%
                    </strong>

                </div>

            </div>

        </div>

    );

}


export default App;