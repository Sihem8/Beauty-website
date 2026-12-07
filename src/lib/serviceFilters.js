const hairstylePattern = /\b(hairstyles?|hair\s+styling|coiffure)\b/i;

export function withoutHairstyleService(services = []) {
  let hairstyleCount = 0;

  return services.filter((service) => {
    const isHairstyle = hairstylePattern.test(
      `${service.name || ''} ${service.category || ''}`
    );

    if (!isHairstyle) return true;

    hairstyleCount += 1;
    return hairstyleCount !== 2;
  });
}
