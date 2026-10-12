import { useEffect, useState } from 'react';
import { Input, Label } from '@codenteq/interfeys';

interface ICategoryTreeProps {
    categories: any;
    selectedCategories?: number[];
    // eslint-disable-next-line no-unused-vars
    setSelectedCategories: (value: (prev: number[]) => number[]) => void;
}

export default function CategoryTree({
    categories,
    selectedCategories,
    setSelectedCategories,
}: ICategoryTreeProps) {
    // eslint-disable-next-line no-unused-vars
    const [examTypeCategories, setExamTypeCategories] = useState<number[]>([]);

    const handleCheck = (category: any, isChecked: boolean) => {
        const categoryIds = getSubCategoryIds(category);
        categoryIds.push(category.id);

        if (isChecked) {
            setExamTypeCategories((prev: any) => {
                const newCategories = [...prev];

                categoryIds.forEach(id => {
                    const checkbox = document.querySelector(
                        '#category-' + id,
                    ) as HTMLInputElement;

                    checkbox.checked = true;

                    if (!newCategories.includes(id)) {
                        newCategories.push(id);
                    }
                });

                return newCategories;
            });
        } else {
            categoryIds.map(id => {
                const checkbox = document.querySelector(
                    '#category-' + id,
                ) as HTMLInputElement;

                checkbox.checked = false;
            });

            setExamTypeCategories((prev: any) =>
                prev.filter((id: number) => !categoryIds.includes(id)),
            );

            setSelectedCategories((prev: number[]) =>
                prev.filter((id: number) => !categoryIds.includes(id)),
            );
        }
    };

    const getSubCategoryIds = (category: any): number[] => {
        let ids: number[] = [];

        if (category.children_tree?.length > 0) {
            category.children_tree.forEach((child: any) => {
                ids.push(child.id);
                if (child.children_tree.length > 0) {
                    ids = [...ids, ...getSubCategoryIds(child)];
                } else {
                    setSelectedCategories((prev: any) => {
                        const newCategories = [...prev];

                        if (!newCategories.includes(child.id)) {
                            newCategories.push(child.id);
                        }

                        return newCategories;
                    });
                }
            });
        } else {
            setSelectedCategories((prev: any) => {
                const newCategories = [...prev];

                if (!newCategories.includes(category.id)) {
                    newCategories.push(category.id);
                }

                return newCategories;
            });
        }
        return ids;
    };

    useEffect(() => {
        if (selectedCategories) {
            selectedCategories.forEach(id => {
                const checkbox = document.querySelector(
                    '#category-' + id,
                ) as HTMLInputElement;

                if (checkbox) {
                    checkbox.checked = true;
                }
            });
        }
    }, [selectedCategories]);

    return (
        <ul>
            {categories.map((category: any) => (
                <li key={category.id} className="list-none m-4">
                    <div className="inline-flex items-center">
                        <Input
                            key={category.id}
                            type="checkbox"
                            id={`category-${category.id}`}
                            onChange={e => handleCheck(category, e.target.checked)}
                        />
                        <Label className="ml-3" htmlFor={`category-${category.id}`}>
                            {category.name}
                        </Label>
                    </div>
                    {category.children_tree?.length > 0 && (
                        <CategoryTree
                            setSelectedCategories={setSelectedCategories}
                            categories={category.children_tree}
                        />
                    )}
                </li>
            ))}
        </ul>
    );
}
