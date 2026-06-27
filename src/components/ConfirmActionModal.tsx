import { type ReactNode } from 'react'
import { Button, ButtonGroup } from '@ag.ds-next/react/button'
import { Modal } from '@ag.ds-next/react/modal'
import { Text } from '@ag.ds-next/react/text'

type ConfirmActionModalProps = {
  children: ReactNode
  confirmLabel?: string
  isOpen: boolean
  onCancel: () => void
  onConfirm: () => void
  title: string
}

export function ConfirmActionModal({
  children,
  confirmLabel = 'Confirm',
  isOpen,
  onCancel,
  onConfirm,
  title,
}: ConfirmActionModalProps) {
  return (
    <Modal
      actions={
        <ButtonGroup>
          <Button type="button" onClick={onConfirm}>
            {confirmLabel}
          </Button>
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        </ButtonGroup>
      }
      isOpen={isOpen}
      title={title}
      onClose={onCancel}
    >
      <Text as="p">{children}</Text>
    </Modal>
  )
}
