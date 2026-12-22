<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep holding-page colors scoped to `.claralign-holding` and its metadata in the maintenance-only head; disabling the central switch must restore the consulting pages without rewriting their content or branding.
- Keep the storefront behind `STOREFRONT_MODE` inside maintenance mode, with styles and metadata scoped to that view, so the holding page and consulting site remain independently restorable.
