package asembly.talis.profile.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * ProfileResponseDto
 */
public record ProfileResponseDto(Long id, String nickname, Integer level, Integer currentXp,
        BigDecimal nextLevelUp, String avatarUrl, String currentStreak, String longestStreak,
        LocalDate lastActivityDay) {
}
