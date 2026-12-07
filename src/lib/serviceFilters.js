const hairstylePattern = /\b(hairstyles?|hair\s+styling|coiffure)\b/i;

export function withoutHairstyleService(services = []) {
  return services.filter((service) =>
    !hairstylePattern.test(`${service.name || ''} ${service.category || ''}`)
  );
}
