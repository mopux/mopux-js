import type { ResponseData } from '../types.js';
import * as v from '../validate.js';
import { Resource } from './resource.js';

export type Tag = NonNullable<ResponseData<'tagsList'>>['tags'][number];

export interface TagListOptions {
  projectId?: number;
}

export class Tags extends Resource {
  /**
   * Task tags in use in the accessible projects (or in one, with `projectId`), with how many of those
   * tasks carry each one, ordered by name. Tags are installation-wide and compared case-insensitively:
   * reuse these names when tagging. Not paginated.
   */
  async list(options: TagListOptions = {}): Promise<Tag[]> {
    const response = await this.connector.get('tags', {
      project_id: options.projectId === undefined ? undefined : v.id(options.projectId, 'projectId'),
    });
    return ((response.data as ResponseData<'tagsList'> | null)?.tags ?? []) as Tag[];
  }
}
