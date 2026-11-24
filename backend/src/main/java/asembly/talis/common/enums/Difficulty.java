package asembly.talis.common.enums;

/**
 * Difficulty
 */
public enum Difficulty {

    EASY(0.8),
    MEDIUM(1.0),
    HARD(1.3),
    EXTRA_HARD(1.6),
    INSANE(2.0);

    private final double multiplier;

    Difficulty(double multiplier) {
        this.multiplier = multiplier;
    }

    public double getMultiplier() {
        return multiplier;
    }

}
