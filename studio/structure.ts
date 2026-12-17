import type {StructureResolver} from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Experience')
        .schemaType('project')
        .child(
          S.documentTypeList('project')
            .title('Experience')
            .defaultOrdering([
              {field: 'displayOrder', direction: 'asc'},
              {field: '_createdAt', direction: 'desc'},
            ]),
        ),
    ])
