import { useState, useEffect, useCallback } from 'react';

const API_KEY = import.meta.env.VITE_CRICAPI_KEY;
const API_URL = 'https://api.cricapi.com/v1/currentMatches';
const REFRESH_INTERVAL = 30000; // 30 seconds

export default function useLiveScore() {
  const [matches, setMatches] = useState([]);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [scorecards, setScorecards] = useState({});

  const fetchScorecard = useCallback(async (matchId) => {
    if (!API_KEY || !matchId) return;
    try {
      const response = await fetch(`https://api.cricapi.com/v1/match_scorecard?apikey=${API_KEY}&id=${matchId}`);
      if (!response.ok) return;
      const result = await response.json();
      if (result.status === 'success' && result.data) {
        setScorecards(prev => ({
          ...prev,
          [matchId]: result.data
        }));
      }
    } catch (err) {
      console.error('Error fetching scorecard:', err);
    }
  }, []);

  const fetchScores = useCallback(async () => {
    if (!API_KEY) {
      setError('API key is missing. Check your .env file.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}?apikey=${API_KEY}&offset=0`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.status !== 'success') {
        throw new Error(result.reason || 'Failed to fetch matches');
      }

      const activeMatches = result.data || [];
      
      const formattedMatches = activeMatches.map(match => {
        // Find batting/bowling info if available in scores
        const score1 = match.score && match.score.length > 0 ? match.score[0] : null;
        const score2 = match.score && match.score.length > 1 ? match.score[1] : null;

        const team1Name = match.teams ? match.teams[0] : 'Team 1';
        const team2Name = match.teams && match.teams.length > 1 ? match.teams[1] : 'Team 2';

        return {
          id: match.id,
          raw: match,
          team1: { 
            name: team1Name, 
            short: team1Name.substring(0, 3).toUpperCase(),
            score: score1 ? score1.r : 0,
            wickets: score1 ? score1.w : 0,
            overs: score1 ? score1.o : 0,
            color: '#6366f1',
            logo: '🏏'
          },
          team2: { 
            name: team2Name, 
            short: team2Name.substring(0, 3).toUpperCase(),
            score: score2 ? score2.r : 0,
            wickets: score2 ? score2.w : 0,
            overs: score2 ? score2.o : 0,
            color: '#06b6d4',
            logo: '⚡'
          },
          status: match.status || 'Match Status Not Available',
          venue: match.venue || 'Unknown Venue',
          matchNo: match.name || 'Live Match',
          date: match.date
        };
      });

      setMatches(formattedMatches);
      
      // Update selected match if it exists, otherwise select first match
      if (formattedMatches.length > 0) {
        setSelectedMatch(prev => {
          if (!prev) return formattedMatches[0];
          const updatedMatch = formattedMatches.find(m => m.id === prev.id);
          return updatedMatch || formattedMatches[0];
        });
      } else {
        setSelectedMatch(null);
      }
      
      setError(null);
      setLastUpdated(new Date());
    } catch (err) {
      console.error('Error fetching live scores:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    (async () => {
      await fetchScores();
    })();

    const intervalId = setInterval(fetchScores, REFRESH_INTERVAL);

    return () => clearInterval(intervalId);
  }, [fetchScores]);

  useEffect(() => {
    if (selectedMatch?.id && !scorecards[selectedMatch.id]) {
      fetchScorecard(selectedMatch.id);
    }
  }, [selectedMatch?.id, fetchScorecard, scorecards]);

  const selectMatch = (matchId) => {
    const match = matches.find(m => m.id === matchId);
    if (match) {
      setSelectedMatch(match);
    }
  };

  return { 
    matches, 
    selectedMatch, 
    loading, 
    error, 
    lastUpdated, 
    selectMatch,
    refresh: fetchScores,
    scorecards,
    fetchScorecard
  };
}
