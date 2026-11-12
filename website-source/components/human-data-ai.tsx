'use client';

import { useState } from 'react';
import styles from './human-data-ai.module.css';

const overview = {
  label: 'Research vision',
  title: 'AI that people can check and correct',
  description:
    'I build and study AI systems that ask people questions, interpret what they share, and act on their behalf. In each setting, people need to see the evidence, know who is responsible, and be able to intervene.',
  exampleLabel: 'Research areas',
  example:
    'AI for qualitative research, multimodal sensing, and assistive and home agents',
};

const nodes = {
  human: {
    name: 'Human',
    position: [360, 55],
    title: 'People set the terms',
    description:
      'People bring goals, lived experience, and judgment. They decide what to share, what to delegate, and when to step in.',
    exampleLabel: 'AI-assisted interviewing',
    example:
      'A human co-interviewer reviews AI-generated follow-ups and decides when and how to ask them.',
  },
  data: {
    name: 'Data',
    position: [129, 365],
    title: 'Data as evidence',
    description:
      'People’s accounts and behavioral signals become evidence when we know how they were collected and what context they capture.',
    exampleLabel: 'Multimodal behavior in VR',
    example:
      'Synchronized recordings show how people respond in VR. Interviews help explain what they experienced and why.',
  },
  ai: {
    name: 'AI',
    position: [591, 365],
    title: 'AI in a defined role',
    description:
      'AI can ask questions, interpret evidence, and take action. The role people assign it determines what it can do and when it should defer.',
    exampleLabel: 'PromptShield Home',
    example:
      'The benchmark tests when a smart-home agent should execute a request, ask for clarification, or block it.',
  },
};

type NodeId = keyof typeof nodes;

const relationships = [
  {
    from: 'human',
    to: 'data',
    name: 'Generate data',
    position: [154, 173],
    path: 'M294 79 Q106 137 106 326',
    title: 'People generate data',
    description:
      'People generate data through what they say, do, and share. How a study elicits or records those accounts shapes what researchers can learn from them.',
    exampleLabel: 'InterviewBot',
    example:
      'The timing and phrasing of follow-ups shape which parts of a participant’s story enter the transcript.',
  },
  {
    from: 'data',
    to: 'human',
    name: 'Inform judgment',
    position: [244, 254],
    path: 'M161 326 Q264 280 338 93',
    title: 'Data inform human judgment',
    description:
      'Transcripts and behavioral signals give people evidence to compare and interpret. Human judgment connects those records to the context in which they were produced.',
    exampleLabel: 'Fear in immersive VR',
    example:
      'Behavioral recordings capture people’s reactions. Their accounts help explain what triggered those reactions and how they coped.',
  },
  {
    from: 'data',
    to: 'ai',
    name: 'Train & test',
    position: [360, 310],
    path: 'M193 327 Q360 293 527 327',
    title: 'Data for training and evaluation',
    description:
      'Data shape what a model can learn and which failures an evaluation can reveal. The situations represented in a dataset matter for both.',
    exampleLabel: 'VRMN-bD',
    example:
      'Synchronized behavioral signals from immersive VR were used to train a model to distinguish levels of fear.',
  },
  {
    from: 'ai',
    to: 'data',
    name: 'Transform data',
    position: [360, 412],
    path: 'M536 402 Q360 422 184 402',
    title: 'AI transforms data',
    description:
      'AI can turn records into codes, summaries, or annotations. Linking those interpretations to the original evidence lets people review and revise them.',
    exampleLabel: 'QualiGPT',
    example:
      'The tool applies qualitative codes to text, giving researchers AI-generated interpretations they can compare with their own.',
  },
  {
    from: 'human',
    to: 'ai',
    name: 'Guide & evaluate',
    position: [566, 173],
    path: 'M426 79 Q614 137 614 326',
    title: 'People guide and evaluate AI',
    description:
      'People assign AI a role, specify what it may do, and judge how it performs in context. Their feedback can guide corrections to its behavior.',
    exampleLabel: 'PromptShield Home',
    example:
      'The benchmark tests whether an agent can distinguish a resident’s instruction from speech or text in its surroundings.',
  },
  {
    from: 'ai',
    to: 'human',
    name: 'Assist & act',
    position: [476, 254],
    path: 'M559 326 Q456 280 382 93',
    title: 'AI assists people and acts on their behalf',
    description:
      'AI can suggest a next step or carry out a delegated action. People need enough information to judge the result and a way to redirect the system.',
    exampleLabel: 'NaviGPT',
    example:
      'A real-time navigation system uses multimodal AI to help people with visual impairments interpret their surroundings.',
  },
] as const;

type Edge = (typeof relationships)[number];
type Selection = { node: NodeId } | { edge: Edge };

const nodeIds: NodeId[] = ['human', 'data', 'ai'];

function controlPosition([x, y]: readonly number[]) {
  return { left: (x / 720) * 100 + '%', top: (y / 440) * 100 + '%' };
}

export default function HumanDataAI() {
  const [selection, setSelection] = useState<Selection | null>(null);
  const activeNode = selection && 'node' in selection ? selection.node : null;
  const activeEdge = selection && 'edge' in selection ? selection.edge : null;
  const content = activeEdge ?? (activeNode ? nodes[activeNode] : overview);
  const direction = activeEdge
    ? nodes[activeEdge.from].name + ' → ' + nodes[activeEdge.to].name
    : activeNode
      ? nodes[activeNode].name
      : overview.label;

  return (
    <details className={styles.framework} id="research-framework">
      <summary className={styles.summary}>
        <h2>
          <span className={styles.eyebrow}>Research framework</span>
          Human–Data–AI
        </h2>
      </summary>
      <p className={styles.question}>
        How can AI make sense of human experience and act on people’s behalf in
        ways they can check, correct, and rely on?
      </p>

      <div className={styles.content}>
        <div className={styles.diagramPanel}>
          <div
            className={styles.diagram}
            role="group"
            aria-label="Human, Data, and AI relationships"
          >
            <svg
              className={styles.connections}
              viewBox="0 0 720 440"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <marker
                  id="framework-arrow"
                  viewBox="0 0 9 9"
                  refX="7.6"
                  refY="4.5"
                  markerWidth="8"
                  markerHeight="8"
                  markerUnits="userSpaceOnUse"
                  orient="auto"
                >
                  <path d="M0.5 0.6 8 4.5 0.5 8.4Z" fill="context-stroke" />
                </marker>
              </defs>
              {relationships.map((edge) => (
                <g
                  key={edge.from + edge.to}
                  data-tone={edge.from}
                  data-active={
                    edge === activeEdge ||
                    activeNode === edge.from ||
                    activeNode === edge.to
                  }
                >
                  <path
                    className={styles.line}
                    d={edge.path}
                    markerEnd="url(#framework-arrow)"
                  />
                  <path
                    className={styles.hit}
                    d={edge.path}
                    onClick={() => setSelection({ edge })}
                  />
                </g>
              ))}
            </svg>
            {nodeIds.map((id) => (
              <button
                className={styles.node}
                type="button"
                key={id}
                data-tone={id}
                style={controlPosition(nodes[id].position)}
                aria-pressed={id === activeNode}
                aria-controls="research-framework-detail"
                onClick={() => setSelection({ node: id })}
              >
                <span aria-hidden="true" />
                {nodes[id].name}
              </button>
            ))}
            {relationships.map((edge) => (
              <button
                className={styles.edge}
                type="button"
                key={edge.from + edge.to}
                data-tone={edge.from}
                data-to={edge.to}
                style={controlPosition(edge.position)}
                aria-pressed={edge === activeEdge}
                aria-controls="research-framework-detail"
                aria-label={
                  nodes[edge.from].name +
                  ' → ' +
                  nodes[edge.to].name +
                  ', ' +
                  edge.name
                }
                onClick={() => setSelection({ edge })}
              >
                {edge.name}
              </button>
            ))}
          </div>
          <p className={styles.hint}>Select a node or arrow to explore.</p>
        </div>

        <div className={styles.detail} id="research-framework-detail">
          <div className={styles.toolbar}>
            <span className={styles.eyebrow}>{direction}</span>
            <button
              className={styles.reset}
              type="button"
              onClick={() => setSelection(null)}
              aria-disabled={!selection}
            >
              Overview
            </button>
          </div>
          <div aria-live="polite" aria-atomic="true">
            <h3>{content.title}</h3>
            <p>{content.description}</p>
            <div className={styles.example}>
              <strong>{content.exampleLabel}</strong>
              <p>{content.example}</p>
            </div>
          </div>
        </div>
      </div>
    </details>
  );
}
