import { useState, useEffect } from 'react';
import Head from 'next/head';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export default function Home() {
  const [incidents, setIncidents] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [incidentsRes, logsRes] = await Promise.all([
        axios.get(`${API_URL}/incidents/active`),
        axios.get(`${API_URL}/analysis/logs`)
      ]);
      setIncidents(incidentsRes.data);
      setLogs(logsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'Critical': return 'bg-red-500';
      case 'High': return 'bg-orange-500';
      case 'Medium': return 'bg-yellow-500';
      case 'Low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getAgentColor = (agent) => {
    switch (agent) {
      case 'Signal Collection': return 'bg-green-500';
      case 'Crisis Detection': return 'bg-yellow-500';
      case 'Situation Analysis': return 'bg-orange-500';
      case 'Action Planning': return 'bg-red-500';
      case 'Simulation': return 'bg-blue-500';
      case 'Outcome Evaluation': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-secondary flex items-center justify-center">
        <div className="text-primary text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>CIRO Dashboard</title>
        <meta name="description" content="Crisis Intelligence & Response Orchestrator" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-secondary text-white">
        {/* Header */}
        <header className="bg-accent border-b border-gray-700">
          <div className="container mx-auto px-6 py-4">
            <h1 className="text-3xl font-bold text-primary">CIRO Dashboard</h1>
            <p className="text-gray-400">Crisis Intelligence & Response Orchestrator</p>
          </div>
        </header>

        <div className="container mx-auto px-6 py-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-accent rounded-lg p-6 border border-gray-700">
              <h3 className="text-gray-400 text-sm mb-2">Active Incidents</h3>
              <p className="text-4xl font-bold text-primary">{incidents.length}</p>
            </div>
            <div className="bg-accent rounded-lg p-6 border border-gray-700">
              <h3 className="text-gray-400 text-sm mb-2">Critical</h3>
              <p className="text-4xl font-bold text-red-500">
                {incidents.filter(i => i.severity === 'Critical').length}
              </p>
            </div>
            <div className="bg-accent rounded-lg p-6 border border-gray-700">
              <h3 className="text-gray-400 text-sm mb-2">High Priority</h3>
              <p className="text-4xl font-bold text-orange-500">
                {incidents.filter(i => i.severity === 'High').length}
              </p>
            </div>
            <div className="bg-accent rounded-lg p-6 border border-gray-700">
              <h3 className="text-gray-400 text-sm mb-2">Agent Activities</h3>
              <p className="text-4xl font-bold text-blue-500">{logs.length}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Active Incidents */}
            <div className="bg-accent rounded-lg p-6 border border-gray-700">
              <h2 className="text-xl font-bold mb-4 text-primary">Active Incidents</h2>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {incidents.length === 0 ? (
                  <p className="text-gray-400">No active incidents</p>
                ) : (
                  incidents.map((incident) => (
                    <div key={incident._id} className="bg-secondary rounded-lg p-4 border border-gray-700">
                      <div className="flex items-center justify-between mb-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold text-white ${getSeverityColor(incident.severity)}`}>
                          {incident.severity}
                        </span>
                        <span className="text-gray-400 text-sm">{new Date(incident.createdAt).toLocaleString()}</span>
                      </div>
                      <h3 className="font-bold text-lg mb-1">{incident.type}</h3>
                      <p className="text-gray-400 mb-2">{incident.location}</p>
                      <p className="text-sm text-primary">Confidence: {incident.confidence}%</p>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Agent Logs */}
            <div className="bg-accent rounded-lg p-6 border border-gray-700">
              <h2 className="text-xl font-bold mb-4 text-primary">AI Agent Logs</h2>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {logs.length === 0 ? (
                  <p className="text-gray-400">No agent logs</p>
                ) : (
                  logs.slice(0, 10).map((log) => (
                    <div key={log._id} className="bg-secondary rounded-lg p-4 border border-gray-700">
                      <div className="flex items-center justify-between mb-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold text-white ${getAgentColor(log.agent)}`}>
                          {log.agent}
                        </span>
                        <span className="text-gray-400 text-sm">{new Date(log.timestamp).toLocaleString()}</span>
                      </div>
                      <p className="font-bold mb-1">{log.action}</p>
                      <p className="text-sm text-primary mb-1">{log.decision}</p>
                      {log.reasoning && <p className="text-xs text-gray-400 italic">{log.reasoning}</p>}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-8 bg-accent rounded-lg p-6 border border-gray-700">
            <h2 className="text-xl font-bold mb-4 text-primary">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="bg-primary hover:bg-red-600 text-white font-bold py-3 px-6 rounded-lg transition">
                Run Simulation
              </button>
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition">
                View Analytics
              </button>
              <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition">
                Generate Report
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
