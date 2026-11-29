package asembly.talis.profile.dto;

import jakarta.validation.constraints.NotBlank;

/**
 * TimezoneRequestDto
 */
public record TimezoneRequestDto(@NotBlank String timezone) {
}
