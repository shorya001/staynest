import ButtonGroup, { ButtonIcon } from "@/components/shared/ButtonGroup";

function ToggleLayout({ value, onValueChange, options }) {
  return (
    <ButtonGroup
      type="single"
      variant="outline"
      value={value}
      onValueChange={onValueChange}
    >
      {options.map((option) => {
        const Icon = option.icon;

        return (
          <ButtonGroup.Item key={option.value} value={option.value}>
            <ButtonIcon>
              <Icon />
            </ButtonIcon>
            {option.label && (
              <ButtonGroup.ButtonLabel className="hidden sm:inline">
                {option.label}
              </ButtonGroup.ButtonLabel>
            )}
          </ButtonGroup.Item>
        );
      })}
    </ButtonGroup>
  );
}

export default ToggleLayout;
