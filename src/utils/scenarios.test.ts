import { describe, expect, it } from 'vitest';
import { SCENARIOS } from '../data/scenarios';
import { COURSE_MODULES } from '../data/modules';
import { ROAD_SIGNS } from '../data/roadSigns';
import { ROAD_MARKINGS } from '../data/roadMarkings';
import { PRE_TRIP_CHECKLIST } from '../data/preTripChecklist';
import { BIKER_GROUP_SIGNALS } from '../data/bikerSignals';
import { INDIA_HELPLINES } from '../data/helplines';
import {
  ESCALATION_STEPS,
  GEOLOCATION_CAMERA_APPS,
  PROOF_CHECKLIST_ITEMS,
  ROAD_ISSUE_TYPES,
  ROAD_JURISDICTIONS,
  STATE_REPORT_PORTALS,
} from '../data/roadReports';
import { getActiveStep, interpolateVehicle } from './interpolation';
import { Language } from '../types/scenario';

const LANGUAGES: Language[] = ['en', 'ta', 'hi', 'ml', 'kn', 'te'];

describe('Road Sense India complete 9-module curriculum, road signs & animations', () => {
  it('activates all 9 course modules and ensures every module has scenarios', () => {
    expect(COURSE_MODULES).toHaveLength(9);
    for (const mod of COURSE_MODULES) {
      expect(mod.status).toBe('available');
      for (const lang of LANGUAGES) {
        expect(mod.title[lang]?.trim().length).toBeGreaterThan(0);
        expect(mod.description[lang]?.trim().length).toBeGreaterThan(0);
      }
      const modScenarios = SCENARIOS.filter((s) => s.moduleId === mod.id);
      expect(modScenarios.length).toBeGreaterThanOrEqual(2);
    }
    expect(SCENARIOS).toHaveLength(40);
  });

  it('validates all 22 road signs, 8 road markings, 8 pre-trip checklist items, 16 biker group signals, and 6 helplines across 6 languages', () => {
    expect(ROAD_SIGNS).toHaveLength(22);
    for (const sign of ROAD_SIGNS) {
      for (const lang of LANGUAGES) {
        expect(sign.title[lang]?.trim().length).toBeGreaterThan(0);
        expect(sign.meaning[lang]?.trim().length).toBeGreaterThan(0);
      }
    }

    expect(ROAD_MARKINGS).toHaveLength(8);
    for (const mark of ROAD_MARKINGS) {
      for (const lang of LANGUAGES) {
        expect(mark.badge[lang]?.trim().length).toBeGreaterThan(0);
        expect(mark.title[lang]?.trim().length).toBeGreaterThan(0);
        expect(mark.meaning[lang]?.trim().length).toBeGreaterThan(0);
      }
    }

    expect(PRE_TRIP_CHECKLIST).toHaveLength(8);
    for (const item of PRE_TRIP_CHECKLIST) {
      expect(item.vehicles.length).toBeGreaterThanOrEqual(1);
      for (const lang of LANGUAGES) {
        expect(item.title[lang]?.trim().length).toBeGreaterThan(0);
        expect(item.detail[lang]?.trim().length).toBeGreaterThan(0);
      }
    }

    expect(BIKER_GROUP_SIGNALS).toHaveLength(16);
    for (const sig of BIKER_GROUP_SIGNALS) {
      for (const lang of LANGUAGES) {
        expect(sig.title[lang]?.trim().length).toBeGreaterThan(0);
        expect(sig.howToSignal[lang]?.trim().length).toBeGreaterThan(0);
        expect(sig.teamAction[lang]?.trim().length).toBeGreaterThan(0);
      }
    }

    expect(INDIA_HELPLINES).toHaveLength(6);
    for (const helpline of INDIA_HELPLINES) {
      for (const lang of LANGUAGES) {
        expect(helpline.title[lang]?.trim().length).toBeGreaterThan(0);
        expect(helpline.description[lang]?.trim().length).toBeGreaterThan(0);
      }
    }

    expect(ROAD_ISSUE_TYPES).toHaveLength(6);
    expect(ROAD_JURISDICTIONS).toHaveLength(3);
    expect(STATE_REPORT_PORTALS).toHaveLength(8);
    expect(PROOF_CHECKLIST_ITEMS).toHaveLength(4);
    expect(ESCALATION_STEPS).toHaveLength(3);
    expect(GEOLOCATION_CAMERA_APPS).toHaveLength(5);

    for (const app of GEOLOCATION_CAMERA_APPS) {
      expect(app.name.trim().length).toBeGreaterThan(0);
      for (const lang of LANGUAGES) {
        expect(app.bestFor[lang]?.trim().length).toBeGreaterThan(0);
        expect(app.detail[lang]?.trim().length).toBeGreaterThan(0);
      }
    }

    for (const issue of ROAD_ISSUE_TYPES) {
      expect(issue.proofTips.length).toBeGreaterThanOrEqual(2);
      for (const lang of LANGUAGES) {
        expect(issue.title[lang]?.trim().length).toBeGreaterThan(0);
        expect(issue.shortLabel[lang]?.trim().length).toBeGreaterThan(0);
        expect(issue.whyItMatters[lang]?.trim().length).toBeGreaterThan(0);
        for (const tip of issue.proofTips) {
          expect(tip[lang]?.trim().length).toBeGreaterThan(0);
        }
      }
    }

    for (const jur of ROAD_JURISDICTIONS) {
      for (const lang of LANGUAGES) {
        expect(jur.title[lang]?.trim().length).toBeGreaterThan(0);
        expect(jur.roadExamples[lang]?.trim().length).toBeGreaterThan(0);
        expect(jur.submissionChannels[lang]?.trim().length).toBeGreaterThan(0);
        for (const issue of ROAD_ISSUE_TYPES) {
          expect(
            jur.primaryAuthorityByIssue[issue.id][lang]?.trim().length
          ).toBeGreaterThan(0);
        }
      }
    }

    for (const state of STATE_REPORT_PORTALS) {
      expect(state.portals.length).toBeGreaterThanOrEqual(1);
      for (const lang of LANGUAGES) {
        expect(state.stateName[lang]?.trim().length).toBeGreaterThan(0);
        for (const portal of state.portals) {
          expect(portal.name[lang]?.trim().length).toBeGreaterThan(0);
          expect(portal.detail[lang]?.trim().length).toBeGreaterThan(0);
        }
      }
    }

    for (const item of PROOF_CHECKLIST_ITEMS) {
      for (const lang of LANGUAGES) {
        expect(item.title[lang]?.trim().length).toBeGreaterThan(0);
        expect(item.detail[lang]?.trim().length).toBeGreaterThan(0);
      }
    }

    for (const step of ESCALATION_STEPS) {
      for (const lang of LANGUAGES) {
        expect(step.title[lang]?.trim().length).toBeGreaterThan(0);
        expect(step.detail[lang]?.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('ensures no Right-Way animation has vehicles overlapping/colliding', () => {
    for (const sc of SCENARIOS) {
      const vehicles = sc.rightWay.vehicles;
      for (let time = 0; time <= sc.rightWay.duration; time += 0.25) {
        for (let i = 0; i < vehicles.length; i++) {
          for (let j = i + 1; j < vehicles.length; j++) {
            const a = interpolateVehicle(vehicles[i].keyframes, time);
            const b = interpolateVehicle(vehicles[j].keyframes, time);
            const dx = Math.abs(a.x - b.x);
            const dy = Math.abs(a.y - b.y);
            const colliding = dx < 28 && dy < 16;
            expect(
              colliding,
              `Overlap in ${sc.id} rightWay at t=${time}s between ${vehicles[i].id} and ${vehicles[j].id}`
            ).toBe(false);
          }
        }
      }
    }
  });

  it('validates all 6 languages, right/wrong outcomes, and 3 quiz questions for all 40 scenarios', () => {
    const seenIds = new Set<string>();
    for (const sc of SCENARIOS) {
      expect(seenIds.has(sc.id)).toBe(false);
      seenIds.add(sc.id);

      for (const lang of LANGUAGES) {
        expect(sc.title[lang]?.trim().length).toBeGreaterThan(0);
        expect(sc.rule[lang]?.trim().length).toBeGreaterThan(0);
        expect(sc.rightWay.summary[lang]?.trim().length).toBeGreaterThan(0);
        expect(sc.wrongWay.summary[lang]?.trim().length).toBeGreaterThan(0);
      }

      expect(sc.rightWay.duration).toBeGreaterThan(0);
      expect(sc.rightWay.vehicles.length).toBeGreaterThan(0);
      expect(sc.rightWay.steps.length).toBeGreaterThan(0);

      expect(sc.wrongWay.duration).toBeGreaterThan(0);
      expect(sc.wrongWay.vehicles.length).toBeGreaterThan(0);
      expect(sc.wrongWay.steps.length).toBeGreaterThan(0);

      expect(sc.quiz).toHaveLength(3);
      for (const q of sc.quiz) {
        expect(q.options.length).toBeGreaterThanOrEqual(3);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
        for (const lang of LANGUAGES) {
          expect(q.question[lang]?.trim().length).toBeGreaterThan(0);
          expect(q.explanation[lang]?.trim().length).toBeGreaterThan(0);
          for (const opt of q.options) {
            expect(opt[lang]?.trim().length).toBeGreaterThan(0);
          }
        }
      }
    }
  });

  it('interpolates vehicle position, angle, and indicator cleanly', () => {
    const keyframes = [
      { time: 0, x: 100, y: 100, angle: 0, indicator: 'none' as const },
      { time: 4, x: 300, y: 160, angle: 10, indicator: 'right' as const },
    ];
    const start = interpolateVehicle(keyframes, 0);
    expect(start.x).toBe(100);
    expect(start.indicator).toBe('none');

    const mid = interpolateVehicle(keyframes, 2);
    expect(mid.x).toBeCloseTo(200, 1);
    expect(mid.y).toBeCloseTo(130, 1);
    expect(mid.angle).toBeCloseTo(5, 1);

    const end = interpolateVehicle(keyframes, 5);
    expect(end.x).toBe(300);
    expect(end.indicator).toBe('right');
  });

  it('selects the active caption step for a given timestamp', () => {
    const steps = SCENARIOS[0].rightWay.steps;
    const step = getActiveStep(steps, 0.5);
    expect(step?.id).toBe(steps[0].id);
  });
});
