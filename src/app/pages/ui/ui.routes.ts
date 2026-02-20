import { Routes } from '@angular/router';
export const UI_ROUTES: Routes = [
  {
    path: 'accordion',
    loadComponent: () =>
      import('./accordion/accordion.component').then((m) => m.AccordionComponent),
  },
  {
    path: 'alert',
    loadComponent: () => import('./alert/alert.component').then((m) => m.AlertComponent),
  },
  {
    path: 'alert-dialog',
    loadComponent: () =>
      import('./alert-dialog/alert-dialog.component').then((m) => m.AlertDialogComponent),
  },
  {
    path: 'aspect-ratio',
    loadComponent: () =>
      import('./aspect-ratio/aspect-ratio.component').then((m) => m.AspectRatioComponent),
  },
  {
    path: 'autocomplete',
    loadComponent: () =>
      import('./autocomplete/autocomplete.component').then((m) => m.AutocompleteComponent),
  },
  {
    path: 'avatar',
    loadComponent: () => import('./avatar/avatar.component').then((m) => m.AvatarComponent),
  },
  {
    path: 'badge',
    loadComponent: () => import('./badge/badge.component').then((m) => m.BadgeComponent),
  },
  {
    path: 'breadcrumb',
    loadComponent: () =>
      import('./breadcrumb/breadcrumb.component').then((m) => m.BreadcrumbComponent),
  },
  {
    path: 'button',
    loadComponent: () => import('./button/button.component').then((m) => m.ButtonComponent),
  },
  {
    path: 'button-group',
    loadComponent: () =>
      import('./button-group/button-group.component').then((m) => m.ButtonGroupComponent),
  },
  {
    path: 'calendar',
    loadComponent: () => import('./calendar/calendar.component').then((m) => m.CalendarComponent),
  },
  {
    path: 'card',
    loadComponent: () => import('./card/card.component').then((m) => m.CardComponent),
  },
  {
    path: 'carousel',
    loadComponent: () => import('./carousel/carousel.component').then((m) => m.CarouselComponent),
  },
  {
    path: 'checkbox',
    loadComponent: () => import('./checkbox/checkbox.component').then((m) => m.CheckboxComponent),
  },
  {
    path: 'collapsible',
    loadComponent: () =>
      import('./collapsible/collapsible.component').then((m) => m.CollapsibleComponent),
  },
  {
    path: 'combobox',
    loadComponent: () => import('./combobox/combobox.component').then((m) => m.ComboboxComponent),
  },
  {
    path: 'command',
    loadComponent: () => import('./command/command.component').then((m) => m.CommandComponent),
  },
  {
    path: 'context-menu',
    loadComponent: () =>
      import('./context-menu/context-menu.component').then((m) => m.ContextMenuComponent),
  },
  {
    path: 'data-table',
    loadComponent: () =>
      import('./data-table/data-table.component').then((m) => m.DataTableComponent),
  },
  {
    path: 'date-picker',
    loadComponent: () =>
      import('./date-picker/date-picker.component').then((m) => m.DatePickerComponent),
  },
  {
    path: 'dialog',
    loadComponent: () => import('./dialog/dialog.component').then((m) => m.DialogComponent),
  },
  {
    path: 'dropdown-menu',
    loadComponent: () =>
      import('./dropdown-menu/dropdown-menu.component').then((m) => m.DropdownMenuComponent),
  },
  {
    path: 'empty',
    loadComponent: () => import('./empty/empty.component').then((m) => m.EmptyComponent),
  },
  {
    path: 'field',
    loadComponent: () => import('./field/field.component').then((m) => m.FieldComponent),
  },
  {
    path: 'form-field',
    loadComponent: () =>
      import('./form-field/form-field.component').then((m) => m.FormFieldComponent),
  },
  {
    path: 'hover-card',
    loadComponent: () =>
      import('./hover-card/hover-card.component').then((m) => m.HoverCardComponent),
  },
  {
    path: 'icon',
    loadComponent: () => import('./icon/icon.component').then((m) => m.IconComponent),
  },
  {
    path: 'input',
    loadComponent: () => import('./input/input.component').then((m) => m.InputComponent),
  },
  {
    path: 'input-group',
    loadComponent: () =>
      import('./input-group/input-group.component').then((m) => m.InputGroupComponent),
  },
  {
    path: 'input-otp',
    loadComponent: () => import('./input-otp/input-otp.component').then((m) => m.InputOtpComponent),
  },
  {
    path: 'item',
    loadComponent: () => import('./item/item.component').then((m) => m.ItemComponent),
  },
  {
    path: 'kbd',
    loadComponent: () => import('./kbd/kbd.component').then((m) => m.KbdComponent),
  },
  {
    path: 'label',
    loadComponent: () => import('./label/label.component').then((m) => m.LabelComponent),
  },
  {
    path: 'menubar',
    loadComponent: () => import('./menubar/menubar.component').then((m) => m.MenubarComponent),
  },
  {
    path: 'navigation-menu',
    loadComponent: () =>
      import('./navigation-menu/navigation-menu.component').then((m) => m.NavigationMenuComponent),
  },
  {
    path: 'pagination',
    loadComponent: () =>
      import('./pagination/pagination.component').then((m) => m.PaginationComponent),
  },
  {
    path: 'popover',
    loadComponent: () => import('./popover/popover.component').then((m) => m.PopoverComponent),
  },
  {
    path: 'progress',
    loadComponent: () => import('./progress/progress.component').then((m) => m.ProgressComponent),
  },
  {
    path: 'radio-group',
    loadComponent: () =>
      import('./radio-group/radio-group.component').then((m) => m.RadioGroupComponent),
  },
  {
    path: 'resizable',
    loadComponent: () =>
      import('./resizable/resizable.component').then((m) => m.ResizableComponent),
  },
  {
    path: 'scroll-area',
    loadComponent: () =>
      import('./scroll-area/scroll-area.component').then((m) => m.ScrollAreaComponent),
  },
  {
    path: 'select',
    loadComponent: () => import('./select/select.component').then((m) => m.SelectComponent),
  },
  {
    path: 'separator',
    loadComponent: () =>
      import('./separator/separator.component').then((m) => m.SeparatorComponent),
  },
  {
    path: 'sheet',
    loadComponent: () => import('./sheet/sheet.component').then((m) => m.SheetComponent),
  },
  {
    path: 'sidebar',
    loadComponent: () => import('./sidebar/sidebar.component').then((m) => m.SidebarComponent),
  },
  {
    path: 'skeleton',
    loadComponent: () => import('./skeleton/skeleton.component').then((m) => m.SkeletonComponent),
  },
  {
    path: 'slider',
    loadComponent: () => import('./slider/slider.component').then((m) => m.SliderComponent),
  },
  {
    path: 'sonner',
    loadComponent: () => import('./sonner/sonner.component').then((m) => m.SonnerComponent),
  },
  {
    path: 'spinner',
    loadComponent: () => import('./spinner/spinner.component').then((m) => m.SpinnerComponent),
  },
  {
    path: 'switch',
    loadComponent: () => import('./switch/switch.component').then((m) => m.SwitchComponent),
  },
  {
    path: 'table',
    loadComponent: () => import('./table/table.component').then((m) => m.TableComponent),
  },
  {
    path: 'tabs',
    loadComponent: () => import('./tabs/tabs.component').then((m) => m.TabsComponent),
  },
  {
    path: 'textarea',
    loadComponent: () => import('./textarea/textarea.component').then((m) => m.TextareaComponent),
  },
  {
    path: 'toggle',
    loadComponent: () => import('./toggle/toggle.component').then((m) => m.ToggleComponent),
  },
  {
    path: 'toggle-group',
    loadComponent: () =>
      import('./toggle-group/toggle-group.component').then((m) => m.ToggleGroupComponent),
  },
  {
    path: 'tooltip',
    loadComponent: () => import('./tooltip/tooltip.component').then((m) => m.TooltipComponent),
  },
];
