import React, { useEffect, useState } from "react";
import "./History.css";

export default function History() {

    const [history, setHistory] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("ALL");

    useEffect(() => {

        const saved =
            JSON.parse(
                localStorage.getItem("scamshield_history") || "[]"
            );

        setHistory(saved);

    }, []);


    function clearHistory() {

        if (
            window.confirm(
                "Delete all scan history?"
            )
        ) {

            localStorage.removeItem(
                "scamshield_history"
            );

            setHistory([]);
        }
    }


    function deleteItem(index) {

        const updated =
            history.filter(
                (_, i) => i !== index
            );

        setHistory(updated);

        localStorage.setItem(
            "scamshield_history",
            JSON.stringify(updated)
        );
    }


    const filteredHistory =
        history.filter(item => {

            const text =
                String(
                    item.message || ""
                ).toLowerCase();

            const matchesSearch =
                text.includes(
                    search.toLowerCase()
                );

            const risk =
                String(
                    item.riskLevel ||
                    item.risk ||
                    ""
                ).toUpperCase();

            const matchesFilter =
                filter === "ALL" ||
                risk.includes(filter);

            return (
                matchesSearch &&
                matchesFilter
            );
        });


    const total =
        history.length;

    const highRisk =
        history.filter(item => {

            const risk =
                String(
                    item.riskLevel ||
                    item.risk ||
                    ""
                ).toLowerCase();

            return (
                risk.includes("high") ||
                risk.includes("critical")
            );

        }).length;


    const safe =
        history.filter(item => {

            const risk =
                String(
                    item.riskLevel ||
                    item.risk ||
                    ""
                ).toLowerCase();

            return (
                risk.includes("safe") ||
                risk.includes("low")
            );

        }).length;


    return (

        <main className="history-page">

            <div className="history-container">


                <div className="history-header">

                    <div>

                        <span className="history-eyebrow">
                            SECURITY CENTER
                        </span>

                        <h1>
                            Scan History
                        </h1>

                        <p>
                            Review your previous
                            ScamShield AI analyses.
                        </p>

                    </div>

                    {history.length > 0 && (

                        <button
                            className="clear-history"
                            onClick={clearHistory}
                        >
                            🗑 Clear History
                        </button>

                    )}

                </div>


                <div className="history-stats">

                    <div className="history-stat">

                        <span>
                            TOTAL SCANS
                        </span>

                        <strong>
                            {total}
                        </strong>

                    </div>


                    <div className="history-stat">

                        <span>
                            HIGH RISK
                        </span>

                        <strong className="danger">
                            {highRisk}
                        </strong>

                    </div>


                    <div className="history-stat">

                        <span>
                            SAFE
                        </span>

                        <strong className="safe">
                            {safe}
                        </strong>

                    </div>

                </div>


                <div className="history-controls">

                    <input
                        type="text"
                        placeholder="🔎 Search scanned messages..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />


                    <select
                        value={filter}
                        onChange={(e) =>
                            setFilter(e.target.value)
                        }
                    >

                        <option value="ALL">
                            All Risks
                        </option>

                        <option value="CRITICAL">
                            Critical
                        </option>

                        <option value="HIGH">
                            High Risk
                        </option>

                        <option value="MEDIUM">
                            Suspicious
                        </option>

                        <option value="LOW">
                            Low Risk
                        </option>

                        <option value="SAFE">
                            Safe
                        </option>

                    </select>

                </div>


                <div className="history-list">

                    {filteredHistory.length === 0 ? (

                        <div className="empty-history">

                            <div>
                                🛡️
                            </div>

                            <h2>
                                No scans found
                            </h2>

                            <p>
                                Your analyzed messages
                                will appear here.
                            </p>

                        </div>

                    ) : (

                        filteredHistory.map(
                            (item, index) => {

                                const risk =
                                    String(
                                        item.riskLevel ||
                                        item.risk ||
                                        "UNKNOWN"
                                    ).toUpperCase();

                                return (

                                    <div
                                        className="history-item"
                                        key={index}
                                    >

                                        <div className="history-icon">
                                            {risk.includes("HIGH") ||
                                            risk.includes("CRITICAL")
                                                ? "⚠️"
                                                : "🛡️"}
                                        </div>


                                        <div className="history-message">

                                            <strong>
                                                {item.message ||
                                                    "No message available"}
                                            </strong>

                                            <span>
                                                {item.date ||
                                                    "Recently analyzed"}
                                            </span>

                                        </div>


                                        <div
                                            className={
                                                `history-risk ${
                                                    risk.includes("HIGH") ||
                                                    risk.includes("CRITICAL")
                                                        ? "danger"
                                                        : risk.includes("LOW") ||
                                                        risk.includes("SAFE")
                                                            ? "safe"
                                                            : "warning"
                                                }`
                                            }
                                        >
                                            {risk}
                                        </div>


                                        <button
                                            className="delete-item"
                                            onClick={() =>
                                                deleteItem(index)
                                            }
                                        >
                                            ×
                                        </button>

                                    </div>

                                );

                            }
                        )

                    )}

                </div>


                <footer className="history-footer">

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