import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { CopyCommand } from '../src/CopyCommand';
afterEach(cleanup);
describe('installation command', () => {
  it('copies the exact command and reports success', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {configurable:true,value:{writeText}});
    render(<CopyCommand command="npx skills add https://github.com/philotheephilix/reactbits.dev-skill --skill react-bits" />);
    fireEvent.click(screen.getByRole('button', {name:'Copy command'}));
    expect(await screen.findByText('Copied')).toBeTruthy();
    expect(writeText).toHaveBeenCalledWith('npx skills add https://github.com/philotheephilix/reactbits.dev-skill --skill react-bits');
  });
  it('keeps the command available when clipboard fails', async () => {
    Object.defineProperty(navigator, 'clipboard', {configurable:true,value:{writeText:vi.fn().mockRejectedValue(new Error('denied'))}});
    render(<CopyCommand command="npm example" />);
    fireEvent.click(screen.getByRole('button', {name:'Copy command'}));
    expect(await screen.findByText(/Select the command/)).toBeTruthy();
    expect((screen.getByRole('textbox') as HTMLTextAreaElement).value).toBe('npm example');
    expect(document.activeElement).toBe(screen.getByRole('textbox'));
  });
});
