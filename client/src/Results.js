export default function Results({ results }) {
    return (
        <>
            <h2>Analysis Results</h2>

            <div className="results-section">
                <h3>Key Skills</h3>
                <ul>
                    {results.keySkills.map((skill, idx) => (
                        <li key={idx}>{skill}</li>
                    ))}
                </ul>
            </div>

            {results.missingSkills && results.missingSkills.length > 0 && (
                <div className="results-section">
                    <h3>Missing Skills</h3>
                    <ul>
                        {results.missingSkills.map((skill, idx) => (
                            <li key={idx}>{skill}</li>
                        ))}
                    </ul>
                </div>
            )}

            {results.suggestedChanges && (
                <div className="results-section">
                    <h3>Suggested Changes</h3>
                    <p>{results.suggestedChanges}</p>
                </div>
            )}

            {results.specificRecommendations && (
                <div className="results-section">
                    <h3>Specific Recommendations</h3>
                    <p>{results.specificRecommendations}</p>
                </div>
            )}

            {results.matchScore !== undefined && (
                <div className="results-section">
                    <h3>Match Score</h3>
                    <p>{results.matchScore}%</p>
                </div>
            )}
        </>
    );
}