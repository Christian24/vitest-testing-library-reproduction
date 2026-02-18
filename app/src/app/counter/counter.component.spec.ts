import { describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { render } from '@testing-library/angular';
import { Counter} from './counter.component';


describe('Counter', () => {

  it('should increment by one', async () => {
    let result = -1;
    const { container } = await render(Counter, {
      inputs: { startCount: 1 },
      on: { counterUpdated: (value) => (result = value) },
    });
    const screen = page.elementLocator(container);
  
    await screen.getByText('Increment').click();

    await expect.element(screen.getByText('1')).toBeInTheDocument();
    expect(result).toBe(1);
  });

  
});
