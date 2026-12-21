/** Product controller. */
import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::product.product', () => ({
  async find(ctx) {
    const { categorySlugs, ...query } = ctx.query;
    if (categorySlugs === undefined) return super.find(ctx);

    const values: unknown[] = Array.isArray(categorySlugs) ? categorySlugs : [categorySlugs];
    if (!values.length || values.length > 100 || !values.every(isCategorySlug)) {
      return ctx.badRequest('Expected 1–100 product category slugs.');
    }

    const categoryFilter = { category: { slug: { $in: [...new Set(values)] } } };
    const filters = query.filters;
    if (filters !== undefined && (!filters || typeof filters !== 'object' || Array.isArray(filters))) {
      return ctx.badRequest('Expected an object for product filters.');
    }

    // Let Strapi validate/sanitize the combined filters and apply pagination as usual.
    ctx.query = {
      ...query,
      filters: filters ? { $and: [filters, categoryFilter] } : categoryFilter,
    };
    return super.find(ctx);
  },
}));

function isCategorySlug(value: unknown): value is string {
  return typeof value === 'string' && /^[\p{L}\p{M}\p{N}._~-]{1,255}$/u.test(value);
}
