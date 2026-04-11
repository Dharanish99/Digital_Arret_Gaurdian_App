// webhook.js — N8N webhook integration with offline mock fallback

const N8N_WEBHOOK_URL = 'https://[INSERT_N8N_WEBHOOK_URL_HERE]';

export const MOCK_RESPONSE = {
  status: 'success',
  analysis: {
    risk_score: 88,
    threat_level: 'CRITICAL',
    threat_type: 'Digital Arrest Fraud',
    triggers_detected: ['CBI officer', 'do not mute', 'money laundering', 'arrest warrant'],
    confidence: 0.94,
    language_detected: 'Hindi',
  },
};

export async function runAnalysis(audioAssetUri) {
  const formData = new FormData();
  formData.append('type', 'audio');
  formData.append('audio_file', {
    uri: audioAssetUri,
    name: 'scam_clip.mp3',
    type: 'audio/mpeg',
  });

  const response = await fetch(N8N_WEBHOOK_URL, {
    method: 'POST',
    body: formData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });

  if (!response.ok) throw new Error(`Webhook error: ${response.status}`);
  return await response.json();
}

export async function runAnalysisWithFallback(audioAssetUri) {
  if (N8N_WEBHOOK_URL.includes('[INSERT')) {
    await new Promise(r => setTimeout(r, 3200));
    return MOCK_RESPONSE;
  }
  try {
    return await runAnalysis(audioAssetUri);
  } catch (e) {
    console.warn('Webhook failed, using mock:', e.message);
    return MOCK_RESPONSE;
  }
}
