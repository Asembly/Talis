package asembly.talis.gamification;

import java.time.LocalDate;
import java.time.ZoneId;

import org.springframework.stereotype.Service;

import asembly.talis.profile.Profile;

/**
 * StreakService
 */
@Service
public class StreakService {

    public void touch(Profile profile) {

        if (profile.getTimezone() == null)
            return;

        var today = LocalDate.now(ZoneId.of(profile.getTimezone()));
        var last = profile.getLastActivityDay();

        if (last != null && !today.isAfter(last))
            return;

        long streak = today.minusDays(1).equals(last) ? profile.getCurrentStreak() + 1 : 1;

        profile.setCurrentStreak(streak);
        profile.setLongestStreak(Math.max(profile.getLongestStreak(), streak));
        profile.setLastActivityDay(today);
    }

}
