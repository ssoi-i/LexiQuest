"""Bayesian knowledge tracing; provisional, uncalibrated parameters."""
from dataclasses import dataclass

@dataclass(frozen=True)
class BKT:
    prior: float = .3
    guess: float = .2
    slip: float = .1
    learn: float = .1

    def __post_init__(self):
        if not all(0 < x < 1 for x in (self.prior,self.guess,self.slip,self.learn)):
            raise ValueError('Parameters must be between 0 and 1')

    def update(self, mastery, correct, assisted=False):
        if not 0 <= mastery <= 1 or type(correct) is not bool:
            raise ValueError('Invalid observation')
        if assisted:
            return mastery  # conservative: no independent evidence
        a = mastery * (1-self.slip if correct else self.slip)
        b = (1-mastery) * (self.guess if correct else 1-self.guess)
        posterior = a/(a+b)
        return posterior + (1-posterior)*self.learn

    def difficulty(self, mastery):
        return 'easy' if mastery < .4 else 'medium' if mastery < .75 else 'hard'

if __name__ == '__main__':
    model=BKT()
    p=model.prior
    print(f'Initial mastery: {p:.1%}')
    for correct in [False, True, True, True]:
        p=model.update(p,correct)
        print(f'{"Correct" if correct else "Incorrect"}: {p:.1%} | {model.difficulty(p)}')
