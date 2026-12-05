import { existsSync, statSync, unlinkSync } from 'node:fs';
import { isAbsolute, relative, resolve } from 'node:path';
import type { Plugin, ResolvedConfig } from 'vite';
import { resumePublication } from '../src/data/resumePublication';

/**
 * Sources stay in public/ for editing tools; only unnecessary release copies are omitted:
 * original portrait files, retired artwork from the previous gallery design, and a withheld PDF.
 */
export function productionAssets(): Plugin {
  let config: ResolvedConfig;
  return {
    name: 'portfolio-release-assets',
    apply: 'build',
    configResolved(resolved) {
      config = resolved;
    },
    closeBundle() {
      const output = resolve(config.root, config.build.outDir);
      const insideRoot = relative(config.root, output);
      if (!insideRoot || insideRoot.startsWith('..') || isAbsolute(insideRoot)) {
        throw new Error('Release asset cleanup requires an output directory inside the project.');
      }
      const omitted = [
        'images/IMG_5930.jpeg',
        'images/Professional_NoBackground.png',
        'images/layers.svg',
        'images/hero-environment.svg',
        ...(resumePublication.status === 'ready' ? [] : ['resume.pdf']),
      ];
      for (const name of omitted) {
        const target = resolve(output, name);
        const withinOutput = relative(output, target);
        if (withinOutput.startsWith('..') || isAbsolute(withinOutput))
          throw new Error('Unsafe output path');
        if (existsSync(target) && statSync(target).isFile()) unlinkSync(target);
      }
      config.logger.info(`Release assets: omitted ${omitted.join(', ')}; source files preserved.`);
    },
  };
}
