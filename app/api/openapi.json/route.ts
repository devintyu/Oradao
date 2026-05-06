import { NextResponse } from 'next/server';

const spec = {
  openapi: '3.0.0',
  info: {
    title: 'OraDao API',
    version: '1.0.0',
    description: 'Public API for OraDao destiny intelligence — Ba Zi concepts, daily Ganzhi oracle, and more.',
    contact: { name: 'OraDao', url: 'https://oradao.com', email: 'oracle@oradao.com' },
    license: { name: 'All rights reserved', url: 'https://oradao.com/legal' },
  },
  servers: [{ url: 'https://oradao.com', description: 'Production' }],
  paths: {
    '/api/concepts/{term}': {
      get: {
        operationId: 'getConcept',
        summary: 'Get Ba Zi / astrology concept definition',
        description: 'Returns a structured definition of a Ba Zi or Western astrology term.',
        parameters: [
          {
            name: 'term',
            in: 'path',
            required: true,
            description: 'The concept term (e.g., bazi, wu-xing, da-yun, saturn-return)',
            schema: { type: 'string', example: 'bazi' },
          },
        ],
        responses: {
          '200': {
            description: 'Concept definition',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    term: { type: 'string' },
                    chinese: { type: 'string' },
                    tradition: { type: 'string', enum: ['eastern', 'western', 'fusion'] },
                    shortDefinition: { type: 'string' },
                    longDefinition: { type: 'string' },
                    relatedTerms: { type: 'array', items: { type: 'string' } },
                    learnMoreUrl: { type: 'string' },
                  },
                },
              },
            },
          },
          '404': { description: 'Term not found' },
        },
        tags: ['Concepts'],
      },
    },
    '/api/daily-oracle': {
      get: {
        operationId: 'getDailyOracle',
        summary: "Get today's Ganzhi energy and oracle interpretation",
        description: "Returns the current day's Heavenly Stem and Earthly Branch combination with element analysis and practical guidance.",
        responses: {
          '200': {
            description: "Today's oracle",
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    date: { type: 'string', format: 'date' },
                    ganzhi: { type: 'string', description: 'e.g., 甲子' },
                    heavenlyStem: { type: 'string' },
                    earthlyBranch: { type: 'string' },
                    element: { type: 'string' },
                    energy: { type: 'string' },
                    guidance: { type: 'string' },
                    favorable: { type: 'array', items: { type: 'string' } },
                    avoid: { type: 'array', items: { type: 'string' } },
                  },
                },
              },
            },
          },
        },
        tags: ['Oracle'],
      },
    },
  },
  tags: [
    { name: 'Concepts', description: 'Ba Zi and Western astrology terminology' },
    { name: 'Oracle', description: 'Daily cosmic intelligence' },
  ],
};

export async function GET() {
  return NextResponse.json(spec, {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=86400',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
