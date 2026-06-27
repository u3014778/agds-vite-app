import { type FormEvent, useState } from 'react'
import { Box } from '@ag.ds-next/react/box'
import { Button } from '@ag.ds-next/react/button'
import { Content } from '@ag.ds-next/react/content'
import {
  FileUpload,
  type FileWithStatus,
} from '@ag.ds-next/react/file-upload'
import { FormStack } from '@ag.ds-next/react/form-stack'
import { H1, H2 } from '@ag.ds-next/react/heading'
import { Prose } from '@ag.ds-next/react/prose'
import { Stack } from '@ag.ds-next/react/stack'
import { Text } from '@ag.ds-next/react/text'

const acceptedDocumentTypes = [
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
] as const

const maxUploadSizeMb = 20
const maxUploadSizeBytes = maxUploadSizeMb * 1024 * 1024

export function Upload() {
  const [files, setFiles] = useState<FileWithStatus[]>([])
  const [formMessage, setFormMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (files.length === 0) {
      setFormMessage('Select a Word or Excel file before uploading.')
      return
    }

    setFiles((currentFiles) =>
      currentFiles.map((file) => Object.assign(file, { status: 'success' })),
    )
    setFormMessage('File upload complete.')
  }

  return (
    <Content>
      <Box paddingY={3}>
        <Stack gap={2}>
          <Prose>
            <H1>Upload</H1>
            <Text as="p" fontSize="md">
              Upload Word or Excel documents for processing.
            </Text>
          </Prose>

          <div className="uploadLayout">
            <Box
              background="shade"
              border
              borderColor="muted"
              className="uploadInstructions"
              padding={1.5}
            >
              <Stack gap={1}>
                <H2>How to upload a file</H2>
                <Text as="p">
                  Prepare a Word or Excel document before you start. Accepted
                  formats are .doc, .docx, .xls, and .xlsx. Each file must be{' '}
                  {maxUploadSizeMb} MB or smaller.
                </Text>
                <Prose>
                  <ol>
                    <li>Select or drag a file into the upload area.</li>
                    <li>Check that the file appears in the selected file list.</li>
                    <li>Select Upload file to submit it.</li>
                  </ol>
                </Prose>
                <Text as="p">
                  If you choose the wrong file, remove it from the list and
                  select another file.
                </Text>
              </Stack>
            </Box>

            <Box
              as="form"
              border
              borderColor="muted"
              className="uploadForm"
              padding={1.5}
              onSubmit={handleSubmit}
            >
              <FormStack>
                {formMessage ? (
                  <Text as="p" className="uploadMessage">
                    {formMessage}
                  </Text>
                ) : null}
                <FileUpload
                  accept={[...acceptedDocumentTypes]}
                  hideThumbnails
                  hint={`Accepted file types: .doc, .docx, .xls, .xlsx. Maximum file size: ${maxUploadSizeMb} MB.`}
                  label="Upload file"
                  maxFiles={1}
                  maxSize={maxUploadSizeBytes}
                  name="documentUpload"
                  value={files}
                  onChange={(nextFiles) => {
                    setFiles(nextFiles)
                    setFormMessage('')
                  }}
                />
                <Button type="submit">Upload file</Button>
              </FormStack>
            </Box>
          </div>
        </Stack>
      </Box>
    </Content>
  )
}
