// navigation functions

// <article> link
export function articleLink( data, description = true ) {

  if (!data?.link || !data?.title) return '';

  return `<li><a href="${ data.link }"><strong>${ data.title }</strong>${ description ? ` ${ data.description || '' }` : '' }</a></li>`;

}
