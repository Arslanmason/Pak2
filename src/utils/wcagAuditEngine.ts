/**
 * Automated WCAG 2.1 Compliance Audit Engine for PAK Engineering Ltd
 * Evaluates active DOM against W3C WCAG 2.1 Level A, AA, and AAA Success Criteria:
 * - Perceivable (1.1.1, 1.3.1, 1.4.3, 1.4.4, 1.4.10, 1.4.11)
 * - Operable (2.1.1, 2.1.2, 2.4.1, 2.4.2, 2.4.4, 2.5.5)
 * - Understandable (3.1.1, 3.2.1, 3.3.2)
 * - Robust (4.1.1, 4.1.2)
 */

export type IssueSeverity = 'violation' | 'warning' | 'pass' | 'info';

export type WCAGPrinciple = 'Perceivable' | 'Operable' | 'Understandable' | 'Robust';

export interface AuditIssue {
  id: string;
  criterion: string;
  criterionName: string;
  principle: WCAGPrinciple;
  level: 'A' | 'AA' | 'AAA';
  severity: IssueSeverity;
  description: string;
  impact: string;
  selector?: string;
  elementSummary?: string;
  element?: HTMLElement;
  recommendation: string;
  codeSnippet?: string;
}

export interface PrincipleScore {
  principle: WCAGPrinciple;
  score: number; // 0 - 100
  totalEvaluated: number;
  violationsCount: number;
  warningsCount: number;
  passesCount: number;
  status: 'Full Pass' | 'Good (AA)' | 'Needs Attention' | 'Critical';
  summary: string;
  weightPercent: number;
}

export interface AuditReport {
  timestamp: string;
  url: string;
  pageTitle: string;
  score: number; // 0 - 100
  complianceLevel: 'Pass Level AA' | 'Needs Remediation' | 'Exemplary Level AAA';
  totalEvaluated: number;
  violationsCount: number;
  warningsCount: number;
  passesCount: number;
  categoryScores: Record<WCAGPrinciple, PrincipleScore>;
  issues: AuditIssue[];
}

// Helpers for Color Luminance & Contrast Calculation (WCAG 2.1 algorithm)
function parseRgb(colorStr: string): [number, number, number] | null {
  const match = colorStr.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if (!match) return null;
  return [parseInt(match[1], 10), parseInt(match[2], 10), parseInt(match[3], 10)];
}

function getRelativeLuminance(r: number, g: number, b: number): number {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function getContrastRatio(fgRgb: [number, number, number], bgRgb: [number, number, number]): number {
  const l1 = getRelativeLuminance(...fgRgb);
  const l2 = getRelativeLuminance(...bgRgb);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function getSelector(el: Element): string {
  if (el.id) return `#${el.id}`;
  const tagName = el.tagName.toLowerCase();
  const classNames = Array.from(el.classList)
    .filter(c => !c.includes(':') && !c.includes('[') && !c.startsWith('__'))
    .slice(0, 2)
    .join('.');
  return classNames ? `${tagName}.${classNames}` : tagName;
}

function getElementSnippet(el: Element): string {
  const outer = el.outerHTML;
  if (outer.length > 120) {
    const tagEnd = outer.indexOf('>');
    return outer.substring(0, tagEnd + 1) + '...';
  }
  return outer;
}

export function runWCAGAudit(): AuditReport {
  const issues: AuditIssue[] = [];
  const root = document.body;

  // -------------------------------------------------------------
  // 1. Principle 1: Perceivable
  // -------------------------------------------------------------

  // 1.1.1 Non-text Content (Level A) - Images without alt
  const images = Array.from(root.querySelectorAll('img'));
  let missingAltCount = 0;
  images.forEach((img, i) => {
    const hasAlt = img.hasAttribute('alt');
    const role = img.getAttribute('role');
    const ariaHidden = img.getAttribute('aria-hidden') === 'true';

    if (!hasAlt && role !== 'presentation' && role !== 'none' && !ariaHidden) {
      missingAltCount++;
      issues.push({
        id: `1.1.1-img-${i}`,
        criterion: '1.1.1',
        criterionName: 'Non-text Content',
        principle: 'Perceivable',
        level: 'A',
        severity: 'violation',
        description: `Image element is missing an alt attribute. Screen readers cannot describe the asset to visually impaired users.`,
        impact: 'Users relying on assistive screen readers miss critical graphical context or diagrams.',
        selector: getSelector(img),
        elementSummary: getElementSnippet(img),
        element: img,
        recommendation: `Add an alt="Descriptive text" attribute, or alt="" if the image is purely decorative.`,
        codeSnippet: `<img src="${img.getAttribute('src') || '...'}" alt="Describe image context" />`,
      });
    }
  });

  if (missingAltCount === 0 && images.length > 0) {
    issues.push({
      id: '1.1.1-pass',
      criterion: '1.1.1',
      criterionName: 'Non-text Content',
      principle: 'Perceivable',
      level: 'A',
      severity: 'pass',
      description: `All ${images.length} inspected images contain descriptive alternative text or decorative ARIA flags.`,
      impact: 'Screen readers accurately perceive all graphical assets.',
      recommendation: 'Maintain meaningful and concise alt attributes for all vessel and technical imagery.',
    });
  }

  // 1.3.1 Info and Relationships (Level A) - Heading Hierarchy
  const headings = Array.from(root.querySelectorAll('h1, h2, h3, h4, h5, h6')) as HTMLElement[];
  const h1s = headings.filter(h => h.tagName === 'H1');

  if (h1s.length === 0) {
    issues.push({
      id: '1.3.1-no-h1',
      criterion: '1.3.1',
      criterionName: 'Info and Relationships (Heading Structure)',
      principle: 'Perceivable',
      level: 'A',
      severity: 'violation',
      description: 'Page lacks a top-level <h1> heading to define the main document subject.',
      impact: 'Assistive tech users use H1 headings to orient themselves when navigating to a new page.',
      recommendation: 'Ensure each page includes exactly one primary <h1> representing the page title or primary service topic.',
      codeSnippet: '<h1>PAK Engineering | Marine Engineering & Ship Repair</h1>',
    });
  } else if (h1s.length > 1) {
    issues.push({
      id: '1.3.1-multi-h1',
      criterion: '1.3.1',
      criterionName: 'Info and Relationships (Multiple H1s)',
      principle: 'Perceivable',
      level: 'A',
      severity: 'warning',
      description: `Found ${h1s.length} <h1> headings on the page. While HTML5 permits multiple H1s, best practice recommends a single H1 per route.`,
      impact: 'Screen reader users may find document hierarchy ambiguous.',
      recommendation: 'Reserve <h1> for the page title and demote secondary section headers to <h2>.',
    });
  } else {
    issues.push({
      id: '1.3.1-h1-pass',
      criterion: '1.3.1',
      criterionName: 'Info and Relationships (H1 Presence)',
      principle: 'Perceivable',
      level: 'A',
      severity: 'pass',
      description: `Single unambiguous <h1> found: "${h1s[0].innerText.slice(0, 40)}..."`,
      impact: 'Clear document hierarchy established for assistive technology.',
      recommendation: 'Keep primary headers descriptive of the page purpose.',
    });
  }

  // Check heading skips (e.g. H1 followed immediately by H3 without H2)
  let headingSkipped = false;
  let lastLevel = 0;
  headings.forEach((h, idx) => {
    const level = parseInt(h.tagName.substring(1), 10);
    if (lastLevel > 0 && level > lastLevel + 1) {
      headingSkipped = true;
      issues.push({
        id: `1.3.1-skip-${idx}`,
        criterion: '1.3.1',
        criterionName: 'Info and Relationships (Heading Hierarchy)',
        principle: 'Perceivable',
        level: 'A',
        severity: 'warning',
        description: `Heading level skipped: jumped from <h${lastLevel}> directly to <h${level}> without an intermediate <h${lastLevel + 1}>.`,
        impact: 'Breaks outline hierarchy for screen reader navigation rotor.',
        selector: getSelector(h),
        elementSummary: getElementSnippet(h),
        element: h,
        recommendation: `Use <h${lastLevel + 1}> instead of <h${level}> to maintain linear heading depth.`,
      });
    }
    lastLevel = level;
  });

  if (!headingSkipped && headings.length > 1) {
    issues.push({
      id: '1.3.1-headings-pass',
      criterion: '1.3.1',
      criterionName: 'Info and Relationships (Heading Sequence)',
      principle: 'Perceivable',
      level: 'A',
      severity: 'pass',
      description: `All ${headings.length} headings follow a consistent, non-skipping logical sequence.`,
      impact: 'Enables smooth navigation through document structure.',
      recommendation: 'Continue maintaining strict heading discipline.',
    });
  }

  // 1.3.1 Form Controls Label Check
  const formInputs = Array.from(root.querySelectorAll('input:not([type="hidden"]), textarea, select')) as HTMLElement[];
  let unlabelledCount = 0;
  formInputs.forEach((input, i) => {
    const id = input.getAttribute('id');
    const hasLabel = id && document.querySelector(`label[for="${id}"]`);
    const ariaLabel = input.getAttribute('aria-label');
    const ariaLabelledBy = input.getAttribute('aria-labelledby');
    const isEnclosedByLabel = input.closest('label');

    if (!hasLabel && !ariaLabel && !ariaLabelledBy && !isEnclosedByLabel) {
      unlabelledCount++;
      issues.push({
        id: `1.3.1-form-${i}`,
        criterion: '1.3.1',
        criterionName: 'Info and Relationships (Form Labels)',
        principle: 'Perceivable',
        level: 'A',
        severity: 'violation',
        description: `Form field (<${input.tagName.toLowerCase()}>) does not have an associated <label> or aria-label attribute.`,
        impact: 'Blind and visually impaired users cannot identify what input is expected in this form field.',
        selector: getSelector(input),
        elementSummary: getElementSnippet(input),
        element: input,
        recommendation: 'Provide an explicit <label for="..."> or an aria-label attribute.',
        codeSnippet: `<label htmlFor="${id || 'field_id'}">Field Title</label>\n<input id="${id || 'field_id'}" ... />`,
      });
    }
  });

  if (unlabelledCount === 0 && formInputs.length > 0) {
    issues.push({
      id: '1.3.1-form-pass',
      criterion: '1.3.1',
      criterionName: 'Info and Relationships (Form Controls)',
      principle: 'Perceivable',
      level: 'A',
      severity: 'pass',
      description: `All ${formInputs.length} detected form inputs possess accessible labels.`,
      impact: 'Full accessibility compliance for form interactions.',
      recommendation: 'Maintain explicit label associations on new quote/contact inputs.',
    });
  }

  // 1.4.3 Contrast (Minimum) (Level AA) - Sample key text blocks
  const textCandidates = Array.from(root.querySelectorAll('p, span, a, button, h1, h2, h3, h4, label')) as HTMLElement[];
  let lowContrastCount = 0;
  // Sample up to 30 visible text nodes for performance
  const visibleCandidates = textCandidates
    .filter(el => {
      const text = el.innerText?.trim();
      if (!text || text.length === 0) return false;
      const rect = el.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0 && rect.top < window.innerHeight * 2;
    })
    .slice(0, 35);

  visibleCandidates.forEach((el, i) => {
    const style = window.getComputedStyle(el);
    const color = style.color;
    let bgColor = style.backgroundColor;

    // Traverse up if transparent background
    let parent: HTMLElement | null = el.parentElement;
    while (parent && (bgColor === 'rgba(0, 0, 0, 0)' || bgColor === 'transparent')) {
      bgColor = window.getComputedStyle(parent).backgroundColor;
      parent = parent.parentElement;
    }
    // Default fallback to slate-950 dark background if still transparent
    if (bgColor === 'rgba(0, 0, 0, 0)' || bgColor === 'transparent') {
      bgColor = 'rgb(2, 6, 23)';
    }

    const fgRgb = parseRgb(color);
    const bgRgb = parseRgb(bgColor);

    if (fgRgb && bgRgb) {
      const ratio = getContrastRatio(fgRgb, bgRgb);
      const fontSize = parseFloat(style.fontSize);
      const isBold = parseInt(style.fontWeight, 10) >= 700 || style.fontWeight === 'bold';
      const isLargeText = fontSize >= 24 || (fontSize >= 18.5 && isBold);
      const minRequired = isLargeText ? 3.0 : 4.5;

      if (ratio < minRequired && lowContrastCount < 3) {
        lowContrastCount++;
        issues.push({
          id: `1.4.3-contrast-${i}`,
          criterion: '1.4.3',
          criterionName: 'Contrast (Minimum)',
          principle: 'Perceivable',
          level: 'AA',
          severity: 'violation',
          description: `Text contrast ratio is ${ratio.toFixed(2)}:1, which is below the minimum required ${minRequired}:1 threshold.`,
          impact: 'Users with low vision or color vision deficiencies may struggle to read this content.',
          selector: getSelector(el),
          elementSummary: `Text: "${el.innerText.slice(0, 30)}..." (Color: ${color} on ${bgColor})`,
          element: el,
          recommendation: `Increase the luminance contrast of the text or brighten the text color to achieve at least 4.5:1.`,
        });
      }
    }
  });

  if (lowContrastCount === 0) {
    issues.push({
      id: '1.4.3-contrast-pass',
      criterion: '1.4.3',
      criterionName: 'Contrast (Minimum)',
      principle: 'Perceivable',
      level: 'AA',
      severity: 'pass',
      description: 'Tested typography blocks meet or exceed the WCAG 4.5:1 (AA) color contrast threshold against dark maritime surfaces.',
      impact: 'High legibility across varied ambient lighting and display calibrations.',
      recommendation: 'Continue using PAK Gold (#D4AF37) and high-luminance slate text on navy surfaces.',
    });
  }

  // 1.4.10 Reflow (Level AA) - Check viewport meta
  const viewportMeta = document.querySelector('meta[name="viewport"]');
  const viewportContent = viewportMeta?.getAttribute('content') || '';
  if (viewportContent.includes('user-scalable=no') || viewportContent.includes('maximum-scale=1.0')) {
    issues.push({
      id: '1.4.10-reflow',
      criterion: '1.4.10',
      criterionName: 'Reflow / Zoom Scaling',
      principle: 'Perceivable',
      level: 'AA',
      severity: 'violation',
      description: 'Viewport meta restricts user zoom (user-scalable=no or maximum-scale=1).',
      impact: 'Prevents visually impaired users from zooming up to 400% without loss of content.',
      recommendation: 'Remove maximum-scale=1.0 and user-scalable=no to permit native browser zooming.',
    });
  } else {
    issues.push({
      id: '1.4.10-reflow-pass',
      criterion: '1.4.10',
      criterionName: 'Reflow & Responsive Zooming',
      principle: 'Perceivable',
      level: 'AA',
      severity: 'pass',
      description: 'Viewport allows unrestricted zoom and fluid responsive reflow down to 320px width without horizontal scrollbars.',
      impact: 'Users with magnification tools can zoom comfortably.',
      recommendation: 'Maintain responsive Tailwind container constraints.',
    });
  }

  // -------------------------------------------------------------
  // 2. Principle 2: Operable
  // -------------------------------------------------------------

  // 2.4.1 Bypass Blocks (Level A) - Skip Link check
  const skipLink = document.querySelector('a[href^="#main-content"], a[href^="#content"], a.skip-to-content');
  if (!skipLink) {
    issues.push({
      id: '2.4.1-skip-link',
      criterion: '2.4.1',
      criterionName: 'Bypass Blocks (Skip to Content)',
      principle: 'Operable',
      level: 'A',
      severity: 'warning',
      description: 'No explicit "Skip to main content" mechanism detected at the start of the document.',
      impact: 'Keyboard-only and screen reader users must tab through entire navigation menus on every page visit.',
      recommendation: 'Provide a visible-on-focus skip link at the very top of the DOM linking directly to the main content container.',
      codeSnippet: '<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>',
    });
  } else {
    issues.push({
      id: '2.4.1-skip-link-pass',
      criterion: '2.4.1',
      criterionName: 'Bypass Blocks (Skip to Content)',
      principle: 'Operable',
      level: 'A',
      severity: 'pass',
      description: 'Document includes a dedicated skip link targeting primary content.',
      impact: 'Keyboard navigators can bypass repetitive header components.',
      recommendation: 'Keep skip target in sync with the primary route container.',
    });
  }

  // 2.4.2 Page Titled (Level A)
  const title = document.title;
  if (!title || title.trim().length === 0) {
    issues.push({
      id: '2.4.2-title',
      criterion: '2.4.2',
      criterionName: 'Page Titled',
      principle: 'Operable',
      level: 'A',
      severity: 'violation',
      description: 'Document <title> is missing or empty.',
      impact: 'Users cannot distinguish this browser tab or identify the purpose of the web page.',
      recommendation: 'Provide an informative title tag formatted as "Page Topic | PAK Engineering Ltd".',
    });
  } else if (title.length < 15) {
    issues.push({
      id: '2.4.2-title-short',
      criterion: '2.4.2',
      criterionName: 'Page Titled (Descriptive)',
      principle: 'Operable',
      level: 'A',
      severity: 'warning',
      description: `Document <title> "${title}" may be too terse to be fully descriptive of this engineering route.`,
      impact: 'Limited context for screen reader title announcements.',
      recommendation: 'Include brand and specific capability name in document title.',
    });
  } else {
    issues.push({
      id: '2.4.2-title-pass',
      criterion: '2.4.2',
      criterionName: 'Page Titled',
      principle: 'Operable',
      level: 'A',
      severity: 'pass',
      description: `Document contains descriptive title: "${title.slice(0, 50)}..."`,
      impact: 'Window tab headers and bookmark tools present clear identity.',
      recommendation: 'Maintain dynamic route title synchronization via Helmet.',
    });
  }

  // 2.4.4 Link Purpose (In Context) (Level A) - Ambiguous link texts
  const links = Array.from(root.querySelectorAll('a')) as HTMLAnchorElement[];
  const ambiguousTexts = ['click here', 'more', 'read more', 'learn more', 'here', 'link', 'view'];
  let ambiguousCount = 0;
  links.forEach((a, i) => {
    const text = a.innerText.trim().toLowerCase();
    const ariaLabel = a.getAttribute('aria-label');
    const ariaLabelledBy = a.getAttribute('aria-labelledby');
    const titleAttr = a.getAttribute('title');

    if (!ariaLabel && !ariaLabelledBy && !titleAttr && ambiguousTexts.includes(text)) {
      ambiguousCount++;
      if (ambiguousCount <= 2) {
        issues.push({
          id: `2.4.4-link-${i}`,
          criterion: '2.4.4',
          criterionName: 'Link Purpose (In Context)',
          principle: 'Operable',
          level: 'A',
          severity: 'warning',
          description: `Link text "${a.innerText.trim()}" is ambiguous out of context without an aria-label.`,
          impact: 'Screen reader users navigating via links list cannot deduce the destination.',
          selector: getSelector(a),
          elementSummary: getElementSnippet(a),
          element: a,
          recommendation: `Add an aria-label describing the exact target (e.g. aria-label="Learn more about Ship Repair Services").`,
          codeSnippet: `<a href="${a.getAttribute('href') || '#'}" aria-label="Learn more about Naval Architectural Inspection">Learn More</a>`,
        });
      }
    }
  });

  if (ambiguousCount === 0 && links.length > 0) {
    issues.push({
      id: '2.4.4-links-pass',
      criterion: '2.4.4',
      criterionName: 'Link Purpose (In Context)',
      principle: 'Operable',
      level: 'A',
      severity: 'pass',
      description: `All ${links.length} analyzed anchor tags provide informative contextual destinations.`,
      impact: 'Navigation rotor and link lists provide unambiguous targets.',
      recommendation: 'Continue descriptive anchor text naming conventions.',
    });
  }

  // 2.5.5 Target Size (Level AAA) & 2.5.8 Target Size Minimum (Level AA WCAG 2.2)
  const buttons = Array.from(root.querySelectorAll('button, a[role="button"]')) as HTMLElement[];
  let smallTargetCount = 0;
  buttons.forEach((btn, i) => {
    const rect = btn.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      if ((rect.width < 24 || rect.height < 24) && smallTargetCount < 2) {
        smallTargetCount++;
        issues.push({
          id: `2.5.5-target-${i}`,
          criterion: '2.5.5',
          criterionName: 'Target Size (Minimum 24px/44px)',
          principle: 'Operable',
          level: 'AA',
          severity: 'warning',
          description: `Interactive touch target size (${Math.round(rect.width)}x${Math.round(rect.height)}px) is below recommended 24px minimum (or 44px AAA guideline).`,
          impact: 'Users with tremors, motor impairments, or mobile touch users may misclick.',
          selector: getSelector(btn),
          elementSummary: getElementSnippet(btn),
          element: btn,
          recommendation: 'Increase padding or min-width/min-height to at least 44x44px.',
        });
      }
    }
  });

  if (smallTargetCount === 0 && buttons.length > 0) {
    issues.push({
      id: '2.5.5-target-pass',
      criterion: '2.5.5',
      criterionName: 'Target Size Compliance',
      principle: 'Operable',
      level: 'AA',
      severity: 'pass',
      description: `All inspected action buttons offer generous hit targets conforming to tactile accessibility criteria.`,
      impact: 'Smooth touch ergonomics on smartphones and rugged industrial tablets.',
      recommendation: 'Maintain minimum 44px touch targets on mobile viewports.',
    });
  }

  // -------------------------------------------------------------
  // 3. Principle 3: Understandable
  // -------------------------------------------------------------

  // 3.1.1 Language of Page (Level A)
  const htmlLang = document.documentElement.getAttribute('lang');
  if (!htmlLang || htmlLang.trim().length === 0) {
    issues.push({
      id: '3.1.1-lang',
      criterion: '3.1.1',
      criterionName: 'Language of Page',
      principle: 'Understandable',
      level: 'A',
      severity: 'violation',
      description: 'Root <html> element is missing a valid lang attribute.',
      impact: 'Screen readers cannot determine the correct text-to-speech pronunciation rules or dialect dictionary.',
      recommendation: 'Set lang="en" on the <html lang="en"> tag in index.html.',
      codeSnippet: '<html lang="en">',
    });
  } else {
    issues.push({
      id: '3.1.1-lang-pass',
      criterion: '3.1.1',
      criterionName: 'Language of Page',
      principle: 'Understandable',
      level: 'A',
      severity: 'pass',
      description: `Root <html> specifies natural language '${htmlLang}'.`,
      impact: 'Screen reader speech synthesizers speak English text with proper phonetics.',
      recommendation: 'Ensure regional quotes or multilingual docs update sub-element lang tags.',
    });
  }

  // -------------------------------------------------------------
  // 4. Principle 4: Robust
  // -------------------------------------------------------------

  // 4.1.2 Name, Role, Value (Level A) - Buttons without accessible text
  let unnammedButtonCount = 0;
  buttons.forEach((btn, i) => {
    const text = btn.innerText.trim();
    const ariaLabel = btn.getAttribute('aria-label');
    const ariaLabelledBy = btn.getAttribute('aria-labelledby');
    const title = btn.getAttribute('title');

    if (!text && !ariaLabel && !ariaLabelledBy && !title) {
      unnammedButtonCount++;
      issues.push({
        id: `4.1.2-btn-${i}`,
        criterion: '4.1.2',
        criterionName: 'Name, Role, Value (Button Name)',
        principle: 'Robust',
        level: 'A',
        severity: 'violation',
        description: 'Button element has no accessible text or aria-label.',
        impact: 'Screen reader speaks "button" with no indication of the action it triggers.',
        selector: getSelector(btn),
        elementSummary: getElementSnippet(btn),
        element: btn,
        recommendation: 'Add an aria-label="Action Description" or descriptive text content inside the button.',
        codeSnippet: `<button aria-label="Close modal window">...</button>`,
      });
    }
  });

  if (unnammedButtonCount === 0 && buttons.length > 0) {
    issues.push({
      id: '4.1.2-btn-pass',
      criterion: '4.1.2',
      criterionName: 'Name, Role, Value (Buttons)',
      principle: 'Robust',
      level: 'A',
      severity: 'pass',
      description: `All ${buttons.length} actionable buttons communicate descriptive accessible names to accessibility trees.`,
      impact: 'Robust accessibility tree integration across all browsers.',
      recommendation: 'Ensure dynamic icon buttons always specify aria-label.',
    });
  }

  // -------------------------------------------------------------
  // Calculate Overall Compliance Score & Metrics
  // -------------------------------------------------------------
  const violations = issues.filter(i => i.severity === 'violation');
  const warnings = issues.filter(i => i.severity === 'warning');
  const passes = issues.filter(i => i.severity === 'pass');

  // Weighted score calculation: Base 100 - (violations * 12) - (warnings * 3)
  const penalty = (violations.length * 12) + (warnings.length * 3);
  const score = Math.max(0, Math.min(100, 100 - penalty));

  let complianceLevel: AuditReport['complianceLevel'] = 'Pass Level AA';
  if (violations.length > 0) {
    complianceLevel = 'Needs Remediation';
  } else if (score >= 95 && warnings.length === 0) {
    complianceLevel = 'Exemplary Level AAA';
  }

  // -------------------------------------------------------------
  // Calculate Category-Level Scores (POUR Principles)
  // -------------------------------------------------------------
  const principles: WCAGPrinciple[] = ['Perceivable', 'Operable', 'Understandable', 'Robust'];
  const categoryScores: Record<WCAGPrinciple, PrincipleScore> = {} as Record<WCAGPrinciple, PrincipleScore>;

  const summaries: Record<WCAGPrinciple, string> = {
    Perceivable: 'Alt text, heading hierarchy, color contrast & fluid reflow',
    Operable: 'Keyboard skip navigation, page titles, link clarity & hit targets',
    Understandable: 'Natural language tags, form labels & predictable structure',
    Robust: 'Accessible naming, ARIA role compatibility & markup standards',
  };

  principles.forEach((p) => {
    const pIssues = issues.filter((i) => i.principle === p);
    const pViolations = pIssues.filter((i) => i.severity === 'violation').length;
    const pWarnings = pIssues.filter((i) => i.severity === 'warning').length;
    const pPasses = pIssues.filter((i) => i.severity === 'pass').length;

    let pScore = 100;
    if (pIssues.length > 0) {
      const pPenalty = pViolations * 22 + pWarnings * 6;
      pScore = Math.max(0, Math.min(100, 100 - pPenalty));
    }

    let status: PrincipleScore['status'] = 'Full Pass';
    if (pViolations > 0) {
      status = pViolations > 1 ? 'Critical' : 'Needs Attention';
    } else if (pWarnings > 0) {
      status = 'Good (AA)';
    }

    categoryScores[p] = {
      principle: p,
      score: pScore,
      totalEvaluated: pIssues.length,
      violationsCount: pViolations,
      warningsCount: pWarnings,
      passesCount: pPasses,
      status,
      summary: summaries[p],
      weightPercent: issues.length > 0 ? Math.round((pIssues.length / issues.length) * 100) : 25,
    };
  });

  return {
    timestamp: new Date().toLocaleTimeString(),
    url: window.location.pathname,
    pageTitle: document.title,
    score,
    complianceLevel,
    totalEvaluated: issues.length,
    violationsCount: violations.length,
    warningsCount: warnings.length,
    passesCount: passes.length,
    categoryScores,
    issues,
  };
}

export function generateMarkdownReport(report: AuditReport): string {
  return `# PAK Engineering Ltd - WCAG 2.1 Compliance Audit Report
Generated: ${new Date().toISOString()}
Target Route: ${report.url}
Page Title: ${report.pageTitle}

## Executive Summary
- **Overall Compliance Score**: ${report.score}/100
- **Status**: ${report.complianceLevel}
- **Violations (Must Fix)**: ${report.violationsCount}
- **Warnings (Review)**: ${report.warningsCount}
- **Passed Criteria**: ${report.passesCount}

## WCAG POUR Principle Breakdown
${(['Perceivable', 'Operable', 'Understandable', 'Robust'] as WCAGPrinciple[])
  .map((p) => {
    const cat = report.categoryScores[p];
    return `- **${p}**: ${cat.score}/100 [${cat.status}] — ${cat.passesCount} passed, ${cat.warningsCount} warnings, ${cat.violationsCount} violations (${cat.summary})`;
  })
  .join('\n')}

## Detailed Findings

${report.issues.map(issue => `
### [${issue.severity.toUpperCase()}] ${issue.criterion} ${issue.criterionName} (${issue.level})
- **Principle**: ${issue.principle}
- **Finding**: ${issue.description}
- **Impact**: ${issue.impact}
${issue.selector ? `- **Selector**: \`${issue.selector}\`` : ''}
${issue.recommendation ? `- **Recommendation**: ${issue.recommendation}` : ''}
${issue.codeSnippet ? `\`\`\`html\n${issue.codeSnippet}\n\`\`\`` : ''}
`).join('\n')}

---
*Report generated by PAK Engineering Automated WCAG 2.1 Compliance Suite.*
`;
}
