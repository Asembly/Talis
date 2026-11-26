package asembly.talis.profile;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import asembly.talis.profile.dto.ProfileResponseDto;

/**
 * ProfileMapper
 */
@Mapper(componentModel = "spring")
public interface ProfileMapper {
    @Mapping(source = "user.nickname", target = "nickname")
    @Mapping(source = "user.avatarUrl", target = "avatarUrl")
    ProfileResponseDto toProfileResponseDto(Profile profile);
}
