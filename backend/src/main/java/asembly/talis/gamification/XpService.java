package asembly.talis.gamification;

import java.math.BigDecimal;
import java.math.RoundingMode;

import org.springframework.stereotype.Service;

import asembly.talis.common.exception.NotFoundException;
import asembly.talis.task.Task;
import jakarta.transaction.Transactional;

/**
 * XpService
 */
@Service
public class XpService {

    private final int BASE_XP = 20;
    private final int TIME_CAP_MIN = 120;
    private final BigDecimal PROFILE_COEFFICIENT = BigDecimal.valueOf(0.5);

    @Transactional
    public void reward(Task task, double difficulty, long totalDuration, long currentDuration) {
        var attribute = task.getAttribute();
        var profile = task.getProfile();

        var map = profile.getAttributesAsMap();
        if (!map.containsKey(attribute.getName()))
            throw new NotFoundException("Attribute", "name", attribute.getName());

        var pa = map.get(attribute.getName());

        double capped = Math.min(Math.max(totalDuration, 0), TIME_CAP_MIN);
        double factor = capped / 60.0;
        double raw = BASE_XP * difficulty * factor;

        var domainXp = BigDecimal.valueOf(raw).setScale(2, RoundingMode.HALF_UP);

        pa.addExperience(domainXp);
        profile.addExperience(domainXp.multiply(PROFILE_COEFFICIENT));
    }

    public BigDecimal calculatePotentialXp(Task task) {
        double difficultyValue = task.getDifficulty().getMultiplier();
        double raw = BASE_XP * difficultyValue * 0.016667;

        return BigDecimal.valueOf(raw).setScale(2, RoundingMode.HALF_UP);
    }
}
