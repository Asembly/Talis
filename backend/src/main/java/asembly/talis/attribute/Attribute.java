package asembly.talis.attribute;

import asembly.talis.common.NamedEntity;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;

/**
 * Attribute
 */
@Entity
@Table
@Getter
@Setter
@NoArgsConstructor
@SuperBuilder
public class Attribute extends NamedEntity {
}
