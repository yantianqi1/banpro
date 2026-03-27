export interface Prompt {
  case_number: number;
  title: string;
  prompt: string;
  description: string;
  contributor: string;
  local_images: Array<{
    original_url: string;
    local_path: string;
    filename: string;
  }>;
  tags?: string[];
}

export interface Tag {
  id: string;
  name: string;
  value: string;
  aliases: string[];
}

export interface TagSubcategory {
  id: string;
  name: string;
  tags: Tag[];
}

export interface TagCategory {
  id: string;
  name: string;
  subcategories: TagSubcategory[];
}

export interface TagData {
  categories: TagCategory[];
  version: string;
}
